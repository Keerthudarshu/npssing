import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/adminAuth";
import {
  getAdminDataSnapshot,
  updateApplicationAdmin,
  updateRegistrationAdmin,
  updateEnquiryAdmin,
  updateCareerAdmin,
} from "@/app/lib/db";
import { generatePaymentToken } from "@/app/lib/paymentTokens";

export async function GET() {
  const session = await isAdminAuthenticated();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const snapshot = await getAdminDataSnapshot();
    return NextResponse.json(snapshot);
  } catch (error) {
    console.error("[admin/records] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load admin records." },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  const session = await isAdminAuthenticated();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { type, id, status, reviewStatus, paymentStatus, adminNotes } = body;

    if (!type || !id) {
      return NextResponse.json(
        { error: "Record type and ID are required." },
        { status: 400 }
      );
    }

    let updated = null;
    if (type === "application") {
      updated = await updateApplicationAdmin(id, { reviewStatus: reviewStatus || status, adminNotes });
    } else if (type === "registration") {
      updated = await updateRegistrationAdmin(id, { status, paymentStatus, adminNotes });
    } else if (type === "enquiry") {
      updated = await updateEnquiryAdmin(id, { status, adminNotes });
    } else if (type === "career") {
      updated = await updateCareerAdmin(id, { status, adminNotes });
    } else {
      return NextResponse.json({ error: "Unsupported record type." }, { status: 400 });
    }

    if (!updated) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, record: updated });
  } catch (error) {
    console.error("[admin/records] PATCH error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update record." },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  const session = await isAdminAuthenticated();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (body.action === "generate_payment_link" && body.recordId) {
      const token = generatePaymentToken(body.recordId, 72);
      const origin = new URL(req.url).origin;
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || origin;
      const paymentUrl = `${baseUrl.replace(/\/$/, "")}/admission/pay?token=${token}`;
      return NextResponse.json({ success: true, paymentUrl });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Action failed." },
      { status: 500 }
    );
  }
}
