import { NextResponse } from "next/server";
import { verifyPaymentToken } from "../../../lib/paymentTokens";
import { getRegistrationById } from "../../../lib/db";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json(
        { error: "Payment token is missing in the request." },
        { status: 400 }
      );
    }

    const tokenResult = verifyPaymentToken(token);
    if (!tokenResult.valid) {
      return NextResponse.json(
        {
          error: tokenResult.error || "Invalid or expired payment link.",
          expired: !!tokenResult.expired,
        },
        { status: 400 }
      );
    }

    const { recordId } = tokenResult;

    // 1. Check DB first
    const localRec = await getRegistrationById(recordId);
    if (localRec) {
      if (localRec.payment_status === "Paid") {
        return NextResponse.json({
          success: true,
          alreadyPaid: true,
          studentName: localRec.student_name,
          parentName: localRec.parent_name,
          grade: localRec.grade,
          message: "Application fee has already been paid for this application.",
        });
      }

      return NextResponse.json({
        success: true,
        alreadyPaid: false,
        recordId: localRec.id,
        studentName: localRec.student_name || "Student",
        parentName: localRec.parent_name || "Parent",
        studentDob: localRec.student_dob || "N/A",
        grade: localRec.grade || "N/A",
        phone: localRec.phone || "",
        email: localRec.email || "",
        amount: localRec.amount || 500,
      });
    }

    // 2. Fallback to Airtable if configured
    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
    const pat = process.env.AIRTABLE_PAT;

    if (!baseId || !tableName || !pat) {
      return NextResponse.json(
        { error: "Application record not found. Please contact admissions." },
        { status: 404 }
      );
    }

    const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(
      tableName
    )}/${recordId}`;

    const res = await fetch(airtableUrl, {
      headers: { Authorization: `Bearer ${pat}` },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Application record not found. Please contact admissions." },
        { status: 404 }
      );
    }

    const record = await res.json();
    const fields = record.fields || {};

    const paymentStatus = fields["Payment Status"] || "Pending";
    const studentName = fields["Student Name"] || "Student";
    const parentName = fields["Parent Name"] || "Parent";
    const studentDob = fields["Student DOB"] || "N/A";
    const grade = fields["Grade Applying"] || "N/A";
    const phone = fields["Phone Number"] || "";
    const email = fields["Email Address"] || "";

    if (paymentStatus === "Paid") {
      return NextResponse.json({
        success: true,
        alreadyPaid: true,
        studentName,
        parentName,
        grade,
        message: "Application fee has already been paid for this application.",
      });
    }

    return NextResponse.json({
      success: true,
      alreadyPaid: false,
      recordId,
      studentName,
      parentName,
      studentDob,
      grade,
      phone,
      email,
      amount: 500,
    });
  } catch (error) {
    console.error("Error in /api/register/resume:", error);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
