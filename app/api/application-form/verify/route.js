import { NextResponse } from "next/server";
import { isApplicationSubmitted } from "@/app/lib/applicationIdempotency";
import {
  getRegistrationById,
  getApplicationByRegistrationOrPayment,
} from "@/app/lib/db";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const recordId = (searchParams.get("recordId") || searchParams.get("regId") || "").trim();
    const paymentId = (searchParams.get("paymentId") || searchParams.get("payId") || "").trim();

    if (!recordId) {
      return NextResponse.json(
        { valid: false, error: "Registration ID is required to verify admission application." },
        { status: 400 }
      );
    }

    if (!paymentId) {
      return NextResponse.json(
        { valid: false, error: "Payment ID is required to verify admission application." },
        { status: 400 }
      );
    }

    if (paymentId.startsWith("pending_")) {
      return NextResponse.json(
        {
          valid: false,
          paymentStatus: "Pending",
          error: "Registration fee payment is pending. Please complete payment before filling out the application form.",
        },
        { status: 402 }
      );
    }

    // 1. Check local database first
    let regFields = null;
    const localRec = await getRegistrationById(recordId);
    if (localRec) {
      regFields = {
        paymentStatus: (localRec.payment_status || "").trim(),
        paymentId: (localRec.payment_id || "").trim(),
        studentName: localRec.student_name || "",
        studentDob: localRec.student_dob || "",
        grade: localRec.grade || "",
        parentName: localRec.parent_name || "",
        phone: localRec.phone || "",
        email: localRec.email || "",
      };
    } else {
      // 2. Fallback to Airtable if configured
      const baseId = process.env.AIRTABLE_BASE_ID;
      const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
      const pat = process.env.AIRTABLE_PAT;

      if (!baseId || !tableName || !pat) {
        return NextResponse.json(
          { valid: false, error: "Registration record not found. Please contact admissions." },
          { status: 404 }
        );
      }

      const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}/${recordId}`;
      const airtableRes = await fetch(airtableUrl, {
        headers: { Authorization: `Bearer ${pat}` },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });

      if (airtableRes.status === 404 || !airtableRes.ok) {
        return NextResponse.json(
          { valid: false, error: "Registration record not found. Please contact admissions." },
          { status: 404 }
        );
      }

      const record = await airtableRes.json();
      const fields = record.fields || {};
      regFields = {
        paymentStatus: (fields["Payment Status"] || "").trim(),
        paymentId: (fields["Payment ID"] || "").trim(),
        studentName: fields["Student Name"] || "",
        studentDob: fields["Student DOB"] || "",
        grade: fields["Grade Applying"] || "",
        parentName: fields["Parent Name"] || "",
        phone: fields["Phone Number"] || "",
        email: fields["Email Address"] || "",
      };
    }

    if (regFields.paymentStatus === "Pending") {
      return NextResponse.json(
        {
          valid: false,
          paymentStatus: "Pending",
          error: "Registration fee payment is pending. Please complete fee payment before accessing the application form.",
        },
        { status: 402 }
      );
    }

    if (regFields.paymentStatus === "Failed") {
      return NextResponse.json(
        {
          valid: false,
          paymentStatus: "Failed",
          error: "Registration fee payment has failed or was cancelled. Application form cannot be accessed.",
        },
        { status: 402 }
      );
    }

    if (regFields.paymentStatus !== "Paid") {
      return NextResponse.json(
        {
          valid: false,
          paymentStatus: regFields.paymentStatus || "Unpaid",
          error: "Registration fee payment has not been verified.",
        },
        { status: 402 }
      );
    }

    if (!regFields.paymentId || regFields.paymentId !== paymentId) {
      return NextResponse.json(
        {
          valid: false,
          error: "Payment ID mismatch. The provided payment ID does not match this registration record.",
        },
        { status: 400 }
      );
    }

    const dbApp = await getApplicationByRegistrationOrPayment(recordId, paymentId);
    const alreadySubmitted = Boolean(dbApp) || isApplicationSubmitted(recordId, paymentId);

    return NextResponse.json({
      valid: true,
      recordId,
      paymentId,
      alreadySubmitted,
      studentName: regFields.studentName,
      studentDob: regFields.studentDob,
      grade: regFields.grade,
      parentName: regFields.parentName,
      phone: regFields.phone,
      email: regFields.email,
    });
  } catch (err) {
    console.error("[application-form/verify] Error:", err.message);
    return NextResponse.json(
      { valid: false, error: "Internal server error occurred while verifying registration." },
      { status: 500 }
    );
  }
}
