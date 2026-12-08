import crypto from "crypto";
import { NextResponse } from "next/server";
import { validateName } from "../../lib/nameValidation.js";
import {
  claimPayment,
  checkAirtablePaidState,
  sendPaymentConfirmationEmails,
} from "../../lib/paymentIdempotency.js";
import {
  markRegistrationPaid,
  recordPaymentEvent,
  getRegistrationById,
} from "../../lib/db.js";

export async function POST(req) {
  try {
    const data = await req.json();
    const { orderId, paymentId, signature, recordId } = data;

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { error: "orderId, paymentId, and signature are required" },
        { status: 400 }
      );
    }

    if (data.parentName) {
      const parentCheck = validateName(data.parentName, "Parent's Name");
      if (!parentCheck.isValid) {
        return NextResponse.json({ error: parentCheck.error }, { status: 400 });
      }
    }
    if (data.studentName) {
      const studentCheck = validateName(data.studentName, "Student Name");
      if (!studentCheck.isValid) {
        return NextResponse.json({ error: studentCheck.error }, { status: 400 });
      }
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
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 400 }
      );
    }

    // 2. Claim Payment Processing Idempotency
    const claim = await claimPayment({
      paymentId,
      orderId,
      recordId,
      channel: "client_register_callback",
    });

    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
    const pat = process.env.AIRTABLE_PAT;

    // Ensure DB marks registration as paid even if duplicate callback
    const localReg = await getRegistrationById(recordId);
    const airtableTargetId = localReg?.airtable_record_id || (recordId && recordId.startsWith("rec") ? recordId : null);

    if (!claim.shouldProcess) {
      await markRegistrationPaid({
        recordId,
        paymentId,
        orderId,
        channel: "client_register_callback",
        studentName: data.studentName || localReg?.student_name || "N/A",
        parentName: data.parentName || localReg?.parent_name || "N/A",
        studentDob: data.studentDob || localReg?.student_dob || "N/A",
        grade: data.grade || localReg?.grade || "N/A",
        phone: data.phone || data.mobile || localReg?.phone || "",
        email: data.email || localReg?.email || "",
      });

      if (airtableTargetId && baseId && tableName && pat) {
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
        }).catch((e) => console.warn("[register] Sync notice:", e.message));
      }

      return NextResponse.json({
        message: "Registration updated successfully!",
        alreadyProcessed: true,
        duplicate: true,
      });
    }

    // 3. Database-Level Check
    const paidState = await checkAirtablePaidState(recordId, paymentId);
    if (paidState.isPaid) {
      await claim.release(true, { orderId, recordId });
      return NextResponse.json({
        message: "Registration updated successfully!",
        alreadyProcessed: true,
        duplicate: true,
      });
    }

    // 4. Update DB & Payment Event
    const updatedReg = await markRegistrationPaid({
      recordId,
      paymentId,
      orderId,
      channel: "Frontend Registration Form",
      studentName: data.studentName || localReg?.student_name || "N/A",
      parentName: data.parentName || localReg?.parent_name || "N/A",
      studentDob: data.studentDob || localReg?.student_dob || "N/A",
      grade: data.grade || localReg?.grade || "N/A",
      phone: data.phone || data.mobile || localReg?.phone || "",
      email: data.email || localReg?.email || "",
      amount: 500,
    });

    await recordPaymentEvent({
      registrationId: updatedReg?.id || recordId,
      orderId,
      paymentId,
      studentName: updatedReg?.student_name || data.studentName || "N/A",
      parentName: updatedReg?.parent_name || data.parentName || "N/A",
      grade: updatedReg?.grade || data.grade || "N/A",
      phone: updatedReg?.phone || data.phone || "",
      email: updatedReg?.email || data.email || "",
      amount: 500,
      status: "paid",
      channel: "client_register_callback",
      rawPayload: data,
    });

    // 5. Optional Airtable Update
    let airtableJson = null;
    if (airtableTargetId && baseId && tableName && pat) {
      const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}/${airtableTargetId}`;
      const airtableRes = await fetch(airtableUrl, {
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
      airtableJson = await airtableRes.json().catch(() => ({}));
      if (!airtableRes.ok) {
        console.warn("[register] Airtable sync failed:", airtableJson);
      }
    }

    // 6. Send Payment Confirmation Notification (Exactly Once)
    const emailResult = await sendPaymentConfirmationEmails({
      studentName: updatedReg?.student_name || data.studentName || "N/A",
      parentName: updatedReg?.parent_name || data.parentName || "N/A",
      grade: updatedReg?.grade || data.grade || "N/A",
      phone: updatedReg?.phone || data.phone || data.mobile || "N/A",
      email: updatedReg?.email || data.email || "",
      paymentId,
      recordId: updatedReg?.id || recordId || "N/A",
      channel: "Frontend Registration Form",
    });

    await claim.release(true, { orderId, recordId: updatedReg?.id || recordId });

    return NextResponse.json({
      message: "Registration updated successfully!",
      recordId: updatedReg?.id || recordId,
      airtableData: airtableJson,
      duplicate: false,
      emailsSent: emailResult.totalSent,
    });
  } catch (error) {
    console.error("SERVER ERROR:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update registration" },
      { status: 500 }
    );
  }
}
