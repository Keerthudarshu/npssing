import Razorpay from "razorpay";
import { NextResponse } from "next/server";
import { validateName } from "../../../lib/nameValidation.js";
import { recordPaymentEvent, logHookEvent } from "../../../lib/db.js";

export async function POST(request) {
  try {
    if (!process.env.RAZORPAY_KEY_SECRET || !process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
      console.error("ERROR: Razorpay keys are missing in environment variables");
      return NextResponse.json(
        { error: "Razorpay gateway is not configured in environment variables." },
        { status: 500 }
      );
    }

    let body = {};
    try {
      body = await request.json();
    } catch {
      // Body can be empty for direct calls
    }

    const {
      recordId,
      studentName,
      parentName,
      phone,
      email,
      grade,
      source,
    } = body;

    if (parentName) {
      const parentCheck = validateName(parentName, "Parent's Name");
      if (!parentCheck.isValid) {
        return NextResponse.json({ error: parentCheck.error }, { status: 400 });
      }
    }
    if (studentName) {
      const studentCheck = validateName(studentName, "Student Name");
      if (!studentCheck.isValid) {
        return NextResponse.json({ error: studentCheck.error }, { status: 400 });
      }
    }

    const razorpay = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const amount = 500 * 100; // ₹500 in paise

    const receiptId = recordId
      ? `app_${recordId.slice(-10)}_${Date.now().toString().slice(-6)}`
      : `rcpt_${Math.random().toString(36).substring(2, 10)}`;

    const options = {
      amount,
      currency: "INR",
      receipt: receiptId,
      notes: {
        recordId: recordId || "",
        studentName: studentName || "",
        parentName: parentName || "",
        phone: phone || "",
        email: email || "",
        grade: grade || "",
        source: source || "Registration Form",
      },
    };

    const order = await razorpay.orders.create(options);

    await recordPaymentEvent({
      registrationId: recordId || null,
      orderId: order.id,
      studentName: studentName || "",
      parentName: parentName || "",
      grade: grade || "",
      phone: phone || "",
      email: email || "",
      amount: 500,
      currency: order.currency || "INR",
      status: "created",
      channel: source || "Registration Form",
      rawPayload: order,
    });

    await logHookEvent({
      hookType: "razorpay_order",
      entityType: "payment",
      entityId: order.id,
      recipient: email || phone || "checkout",
      status: "sent",
      details: `Razorpay order created (${order.id}) for record ${recordId || "N/A"}`,
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error("RAZORPAY ORDER API ERROR:", error);
    return NextResponse.json(
      { error: error.message || "Error creating order" },
      { status: 500 }
    );
  }
}
