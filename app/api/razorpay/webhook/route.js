import { NextResponse } from "next/server";
import crypto from "crypto";
import {
  claimPayment,
  checkAirtablePaidState,
  sendPaymentConfirmationEmails,
} from "../../../lib/paymentIdempotency.js";
import {
  markRegistrationPaid,
  recordPaymentEvent,
  getRegistrationById,
  logHookEvent,
} from "../../../lib/db.js";

export async function POST(req) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json(
        { error: "Server misconfiguration: missing webhook secret" },
        { status: 500 }
      );
    }

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    const sigBuf = Buffer.from(signature);
    const expBuf = Buffer.from(expectedSignature);

    if (
      sigBuf.length !== expBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expBuf)
    ) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    await logHookEvent({
      hookType: "razorpay_webhook",
      entityType: "payment",
      entityId: event.id || null,
      recipient: "webhook",
      status: "sent",
      details: `Verified Razorpay webhook event: ${event.event}`,
    });

    if (event.event === "payment.failed") {
      const paymentEntity = event.payload?.payment?.entity || {};
      const notes = paymentEntity.notes || {};
      await recordPaymentEvent({
        registrationId: notes.recordId || null,
        orderId: paymentEntity.order_id || null,
        paymentId: paymentEntity.id || null,
        eventId: event.id || null,
        studentName: notes.studentName || "",
        parentName: notes.parentName || "",
        grade: notes.grade || "",
        phone: notes.phone || paymentEntity.contact || "",
        email: notes.email || paymentEntity.email || "",
        amount: paymentEntity.amount ? Math.round(paymentEntity.amount / 100) : 500,
        status: "failed",
        channel: "razorpay_webhook_payment.failed",
        rawPayload: event,
      });

      return NextResponse.json(
        {
          success: true,
          event: event.event,
          message: "Failed payment event acknowledged without marking Paid",
        },
        { status: 200 }
      );
    }

    if (event.event === "order.paid" || event.event === "payment.captured") {
      const orderEntity = event.payload?.order?.entity || {};
      const paymentEntity = event.payload?.payment?.entity || {};

      if (paymentEntity.status && paymentEntity.status === "failed") {
        return NextResponse.json(
          { success: true, message: "Payment status is failed; ignored" },
          { status: 200 }
        );
      }

      const notes = orderEntity.notes || paymentEntity.notes || {};
      const recordId = notes.recordId || null;
      const paymentId = paymentEntity.id || orderEntity.id;
      const eventId = event.id || req.headers.get("x-razorpay-event-id") || null;

      const studentName = notes.studentName || "N/A";
      const parentName = notes.parentName || "N/A";
      const studentDob = notes.studentDob || notes.dob || "N/A";
      const grade = notes.grade || "N/A";
      const phone = notes.phone || paymentEntity.contact || "N/A";
      const email = notes.email || paymentEntity.email || "";

      if (!paymentId) {
        return NextResponse.json({ error: "Missing payment identifiers" }, { status: 400 });
      }

      const claim = await claimPayment({
        paymentId,
        eventId,
        orderId: orderEntity.id,
        recordId,
        channel: `razorpay_webhook_${event.event}`,
      });

      if (!claim.shouldProcess) {
        return NextResponse.json(
          {
            received: true,
            duplicate: true,
            message: "Payment already processed",
            paymentId,
          },
          { status: 200 }
        );
      }

      const paidState = await checkAirtablePaidState(recordId, paymentId);
      if (paidState.isPaid) {
        await claim.release(true, {
          orderId: orderEntity.id,
          recordId: recordId || paidState.recordId,
        });
        return NextResponse.json(
          {
            received: true,
            duplicate: true,
            message: "Record already marked as paid",
            paymentId,
          },
          { status: 200 }
        );
      }

      // Update DB
      const regRecord = await markRegistrationPaid({
        recordId,
        paymentId,
        orderId: orderEntity.id || paymentEntity.order_id || null,
        channel: `Razorpay Webhook (${event.event})`,
        studentName,
        parentName,
        studentDob,
        grade,
        phone,
        email,
        amount: paymentEntity.amount ? Math.round(paymentEntity.amount / 100) : 500,
      });

      const resolvedRecordId = regRecord?.id || recordId;

      await recordPaymentEvent({
        registrationId: resolvedRecordId,
        orderId: orderEntity.id || paymentEntity.order_id || null,
        paymentId,
        eventId,
        studentName: regRecord?.student_name || studentName,
        parentName: regRecord?.parent_name || parentName,
        grade: regRecord?.grade || grade,
        phone: regRecord?.phone || phone,
        email: regRecord?.email || email,
        amount: paymentEntity.amount ? Math.round(paymentEntity.amount / 100) : 500,
        status: "paid",
        channel: `razorpay_webhook_${event.event}`,
        rawPayload: event,
      });

      // Optional Airtable Sync
      const baseId = process.env.AIRTABLE_BASE_ID;
      const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
      const pat = process.env.AIRTABLE_PAT;
      const localReg = resolvedRecordId ? await getRegistrationById(resolvedRecordId) : null;
      const airtableTargetId =
        localReg?.airtable_record_id || (recordId?.startsWith("rec") ? recordId : null);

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
            const insertUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`;
            await fetch(insertUrl, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${pat}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                records: [
                  {
                    fields: {
                      "Student Name": studentName,
                      "Parent Name": parentName,
                      "Student DOB": studentDob,
                      "Grade Applying": grade,
                      "Phone Number": phone,
                      "Email Address": email,
                      "Payment Status": "Paid",
                      "Payment ID": paymentId,
                    },
                  },
                ],
                typecast: true,
              }),
            });
          }
        } catch (atErr) {
          console.warn("[Razorpay Webhook] Airtable sync warning:", atErr.message);
        }
      }

      const emailResult = await sendPaymentConfirmationEmails({
        studentName: regRecord?.student_name || studentName,
        parentName: regRecord?.parent_name || parentName,
        grade: regRecord?.grade || grade,
        phone: regRecord?.phone || phone,
        email: regRecord?.email || email,
        paymentId,
        recordId: resolvedRecordId,
        channel: `Razorpay Webhook (${event.event})`,
      });

      await claim.release(true, {
        orderId: orderEntity.id,
        recordId: resolvedRecordId,
      });

      return NextResponse.json(
        {
          success: true,
          event: event.event,
          duplicate: false,
          emailsSent: emailResult.totalSent,
          paymentId,
        },
        { status: 200 }
      );
    }

    return NextResponse.json({ success: true, event: event.event }, { status: 200 });
  } catch (err) {
    console.error("Error processing Razorpay webhook:", err);
    return NextResponse.json(
      { error: "Internal server error in webhook handler" },
      { status: 500 }
    );
  }
}
