import crypto from "crypto";
import { NextResponse } from "next/server";
import {
  claimPayment,
  checkAirtablePaidState,
  sendPaymentConfirmationEmails,
} from "../../../lib/paymentIdempotency.js";
import {
  markRegistrationPaid,
  recordPaymentEvent,
  getRegistrationById,
} from "../../../lib/db.js";

export async function POST(req) {
  try {
    const data = await req.json();
    const { orderId, paymentId, signature } = data;

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { message: "Missing orderId, paymentId, or signature" },
        { status: 400 }
      );
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { error: "RAZORPAY_KEY_SECRET is not configured" },
        { status: 500 }
      );
    }

    // 1. Verify Signature (Timing-Safe)
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(orderId + "|" + paymentId)
      .digest("hex");

    const genBuf = Buffer.from(generatedSignature);
    const sigBuf = Buffer.from(signature || "");
    if (
      genBuf.length !== sigBuf.length ||
      !crypto.timingSafeEqual(genBuf, sigBuf)
    ) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 400 });
    }

    // 2. Claim Payment Processing Idempotency
    const claim = await claimPayment({
      paymentId,
      orderId,
      recordId: data.recordId,
      channel: "direct_paid_enquiry",
    });

    if (!claim.shouldProcess) {
      return NextResponse.json({
        success: true,
        message: "Payment already recorded",
        duplicate: true,
      });
    }

    // 3. Database Check
    const paidState = await checkAirtablePaidState(data.recordId, paymentId);
    if (paidState.isPaid) {
      await claim.release(true, { orderId, recordId: data.recordId || paidState.recordId });
      return NextResponse.json({
        success: true,
        message: "Payment already recorded",
        duplicate: true,
      });
    }

    // 4. Optional Airtable Update/Insert
    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
    const pat = process.env.AIRTABLE_PAT;
    const localExisting = data.recordId ? await getRegistrationById(data.recordId) : null;
    const airtableTargetId = localExisting?.airtable_record_id || (data.recordId?.startsWith("rec") ? data.recordId : null);
    let finalAirtableId = airtableTargetId;

    if (baseId && tableName && pat) {
      try {
        if (airtableTargetId) {
          const recordUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}/${airtableTargetId}`;
          await fetch(recordUrl, {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${pat}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              typecast: true,
              fields: {
                "Payment Status": "Paid",
                "Payment ID": paymentId,
              },
            }),
          });
        } else {
          const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`;
          const insertRes = await fetch(airtableUrl, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${pat}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              records: [
                {
                  fields: {
                    "Student Name": data.studentName || "N/A",
                    "Parent Name": data.parentName || "N/A",
                    "Student DOB": data.studentDob || "N/A",
                    "Phone Number": data.phone || "",
                    "Email Address": data.email || "",
                    "Grade Applying": data.grade || "Not Specified",
                    "Payment Status": "Paid",
                    "Payment ID": paymentId,
                  },
                },
              ],
              typecast: true,
            }),
          });
          if (insertRes.ok) {
            const insertJson = await insertRes.json().catch(() => ({}));
            finalAirtableId = insertJson.records?.[0]?.id || null;
          }
        }
      } catch (atErr) {
        console.warn("[direct-paid] Airtable sync warning:", atErr.message);
      }
    }

    // 5. Save in DB
    const regRecord = await markRegistrationPaid({
      recordId: data.recordId || finalAirtableId,
      paymentId,
      orderId,
      channel: "Direct Admission (Enquiry Modal)",
      studentName: data.studentName || "N/A",
      parentName: data.parentName || "N/A",
      studentDob: data.studentDob || "N/A",
      grade: data.grade || "Not Specified",
      phone: data.phone || "",
      email: data.email || "",
      amount: 500,
      airtableRecordId: finalAirtableId,
    });

    const finalRecordId = regRecord?.id || data.recordId || finalAirtableId || "N/A";

    await recordPaymentEvent({
      registrationId: finalRecordId,
      orderId,
      paymentId,
      studentName: data.studentName || "N/A",
      parentName: data.parentName || "N/A",
      grade: data.grade || "Not Specified",
      phone: data.phone || "",
      email: data.email || "",
      amount: 500,
      status: "paid",
      channel: "direct_paid_enquiry",
      rawPayload: data,
    });

    // 6. Send Payment Confirmation Notification
    const emailResult = await sendPaymentConfirmationEmails({
      studentName: data.studentName || "N/A",
      parentName: data.parentName || "N/A",
      grade: data.grade || "Not Specified",
      phone: data.phone || "N/A",
      email: data.email || "",
      paymentId,
      recordId: finalRecordId,
      channel: "Direct Admission (Enquiry Modal)",
    });

    await claim.release(true, { orderId, recordId: finalRecordId });

    return NextResponse.json({
      success: true,
      recordId: finalRecordId,
      message: "Saved to Database",
      duplicate: false,
      emailsSent: emailResult.totalSent,
    });
  } catch (error) {
    console.error("Direct Paid API Error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}
