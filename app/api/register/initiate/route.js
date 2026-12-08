import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateName } from "../../../lib/nameValidation.js";
import { escapeHtml } from "../../../lib/htmlEscape.js";
import {
  upsertRegistrationLead,
  findPaidRegistrationByPhoneAndStudent,
  updateRegistrationAirtableId,
  logHookEvent,
} from "../../../lib/db.js";

const inFlightInitiations = new Map();
const recentInitiations = new Map();
const INITIATE_WINDOW_MS = 120 * 1000;

function cleanupExpiredInitiations() {
  const now = Date.now();
  for (const [key, entry] of recentInitiations.entries()) {
    if (now - entry.timestamp > INITIATE_WINDOW_MS) {
      recentInitiations.delete(key);
    }
  }
}

function cleanupInFlight(keys) {
  for (const k of keys) {
    inFlightInitiations.delete(k);
  }
}

function getInitiateKeys(data) {
  const keys = [];
  if (data.idempotencyKey && typeof data.idempotencyKey === "string" && data.idempotencyKey.trim()) {
    keys.push(`key_${data.idempotencyKey.trim()}`);
  }

  const phone = (data.phone || data.mobile || data.phoneNumber || "")
    .toString()
    .replace(/\D/g, "")
    .slice(-10);
  const student = (data.studentName || data.childName || "")
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, "");
  const grade = (data.grade || "")
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, "");

  if (phone) {
    keys.push(`sig_${phone}_${student}_${grade}`);
  }

  return { keys, phone, student, grade };
}

async function checkExistingPaidRecord(cleanPhone, cleanStudent) {
  const localPaid = await findPaidRegistrationByPhoneAndStudent(cleanPhone, cleanStudent);
  if (localPaid) {
    return { id: localPaid.id, source: "db" };
  }

  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
  const pat = process.env.AIRTABLE_PAT;

  if (!baseId || !tableName || !pat || !cleanPhone) return null;

  try {
    const formula = `AND({Phone Number} = '${cleanPhone}', {Payment Status} = 'Paid')`;
    const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?filterByFormula=${encodeURIComponent(formula)}&maxRecords=3`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${pat}` },
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      for (const rec of data.records || []) {
        const recStudent = (rec.fields["Student Name"] || "").toString().toLowerCase().replace(/[^a-z0-9]/g, "");
        if (!cleanStudent || recStudent === cleanStudent) {
          return rec;
        }
      }
    }
  } catch (err) {
    console.warn("[register/initiate] checkExistingPaidRecord notice:", err.message);
  }
  return null;
}

export async function POST(req) {
  try {
    const data = await req.json();

    const parentName = data.parentName || data.name || "";
    const parentCheck = validateName(parentName, "Parent's Name", "Parent’s Name is required.");
    if (!parentCheck.isValid) {
      return NextResponse.json({ error: parentCheck.error }, { status: 400 });
    }

    const studentName = data.studentName || data.childName || "";
    const studentCheck = validateName(studentName, "Student Name", "Student Name is required.");
    if (!studentCheck.isValid) {
      return NextResponse.json({ error: studentCheck.error }, { status: 400 });
    }

    cleanupExpiredInitiations();
    const { keys, phone, student, grade } = getInitiateKeys(data);

    const existingPaid = await checkExistingPaidRecord(phone, student);
    if (existingPaid) {
      return NextResponse.json({
        recordId: existingPaid.id,
        alreadyPaid: true,
        duplicate: true,
        message: "Registration already completed and paid.",
      });
    }

    for (const k of keys) {
      if (recentInitiations.has(k)) {
        const cached = recentInitiations.get(k);
        if (Date.now() - cached.timestamp < INITIATE_WINDOW_MS) {
          return NextResponse.json({
            recordId: cached.recordId,
            message: "Lead already captured",
            duplicate: true,
          });
        }
      }
    }

    const existingInFlight = keys.map((k) => inFlightInitiations.get(k)).find(Boolean);
    if (existingInFlight) {
      try {
        const result = await existingInFlight;
        return NextResponse.json(
          {
            ...result,
            message: "Lead already captured",
            duplicate: true,
          },
          { status: 200 }
        );
      } catch {
        console.warn(`[register/initiate] In-flight request failed, allowing fresh attempt.`);
      }
    }

    let resolveInFlight, rejectInFlight;
    const inFlightPromise = new Promise((resolve, reject) => {
      resolveInFlight = resolve;
      rejectInFlight = reject;
    });
    inFlightPromise.catch(() => {});
    for (const k of keys) {
      inFlightInitiations.set(k, inFlightPromise);
    }

    const cleanIdempKey =
      data.idempotencyKey && typeof data.idempotencyKey === "string"
        ? data.idempotencyKey.trim().replace(/[^a-zA-Z0-9_-]/g, "")
        : "";
    const stablePaymentId = cleanIdempKey
      ? `pending_${cleanIdempKey}`
      : `pending_reg_${phone}_${student}_${grade}`;

    // 1. Optional Airtable Sync (if configured)
    let airtableRecordId = null;
    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
    const pat = process.env.AIRTABLE_PAT;

    if (baseId && tableName && pat) {
      try {
        const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`;
        const airtablePayload = {
          performUpsert: {
            fieldsToMergeOn: ["Payment ID"],
          },
          records: [
            {
              fields: {
                "Student Name": studentName.trim(),
                "Parent Name": parentName ? parentName.trim() : "N/A",
                "Student DOB": data.studentDob || data.childDob || "N/A",
                "Grade Applying": data.grade || "",
                "Phone Number": data.phone || data.mobile || data.phoneNumber || "",
                "Email Address": data.email || "",
                "Payment Status": "Pending",
                "Payment ID": stablePaymentId,
              },
            },
          ],
          typecast: true,
        };

        const airtableRes = await fetch(airtableUrl, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${pat}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(airtablePayload),
        });

        if (airtableRes.ok) {
          const airtableJson = await airtableRes.json();
          airtableRecordId = airtableJson.records?.[0]?.id || null;
          await logHookEvent({
            hookType: "airtable_sync",
            entityType: "registration",
            entityId: airtableRecordId,
            recipient: tableName,
            status: "sent",
            details: `Upserted lead in Airtable (${airtableRecordId})`,
          });
        } else {
          const err = await airtableRes.json().catch(() => ({}));
          await logHookEvent({
            hookType: "airtable_sync",
            entityType: "registration",
            recipient: tableName,
            status: "failed",
            details: JSON.stringify(err),
          });
        }
      } catch (atErr) {
        console.warn("[register/initiate] Airtable sync warning:", atErr.message);
      }
    }

    // 2. Primary Database Save
    const { record, isNew } = await upsertRegistrationLead({
      id: airtableRecordId || null,
      idempotencyKey: stablePaymentId,
      studentName: studentName.trim(),
      parentName: parentName ? parentName.trim() : "N/A",
      studentDob: data.studentDob || data.childDob || "N/A",
      grade: data.grade || "",
      phone: data.phone || data.mobile || data.phoneNumber || "",
      email: data.email || "",
      source: data.source || "Admission Registration",
      paymentStatus: "Pending",
      paymentId: stablePaymentId,
      airtableRecordId,
    });

    const recordId = record?.id;
    if (!recordId) {
      cleanupInFlight(keys);
      rejectInFlight(new Error("Failed to persist registration record"));
      return NextResponse.json(
        { error: "Failed to save registration lead. Please try again." },
        { status: 500 }
      );
    }

    if (airtableRecordId) {
      await updateRegistrationAirtableId(recordId, airtableRecordId);
    }

    // 3. Send email hook ONLY if newly created record
    if (isNew) {
      const adminRecipients = [process.env.TO_EMAIL, process.env.TO_EMAIL2].filter(Boolean);
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS && adminRecipients.length > 0) {
        try {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS,
            },
          });

          const dateFormatted = new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });

          const leadRef = `LEAD_${recordId.slice(-8).toUpperCase()}`;

          const mailOptions = {
            from: process.env.EMAIL_USER,
            to: adminRecipients,
            subject: `New Registration Lead: ${studentName.trim()} (${data.grade || "General"}) - Pending Payment [Ref: #${leadRef}] - ${dateFormatted}`,
            headers: {
              "X-Entity-Ref-ID": leadRef,
            },
            html: `
              <h2>New Registration Initiated</h2>
              <p>A new user has filled out the form but has not paid yet.</p>
              <hr />
              <p><strong>Lead Reference:</strong> <code>#${escapeHtml(leadRef)}</code> (Record ID: <code>${escapeHtml(recordId)}</code>)</p>
              <p><strong>Initiated At:</strong> ${escapeHtml(dateFormatted)} IST</p>
              <p><strong>Parent Name:</strong> ${escapeHtml(parentName || "N/A")}</p>
              <p><strong>Student Name:</strong> ${escapeHtml(studentName)}</p>
              <p><strong>Student Date of Birth:</strong> ${escapeHtml(data.studentDob || data.childDob || "N/A")}</p>
              <p><strong>Grade Applying:</strong> ${escapeHtml(data.grade || "N/A")}</p>
              <p><strong>Phone Number:</strong> ${escapeHtml(data.phone || data.mobile || data.phoneNumber || "N/A")}</p>
              <p><strong>Email Address:</strong> ${escapeHtml(data.email || "N/A")}</p>
              <p><strong>Status:</strong> Pending Payment</p>
            `,
          };

          await transporter.sendMail(mailOptions);
          await logHookEvent({
            hookType: "email_admin",
            entityType: "registration",
            entityId: recordId,
            recipient: adminRecipients.join(", "),
            status: "sent",
            details: `Pending registration lead email sent (${leadRef})`,
          });
        } catch (emailErr) {
          console.error("[register/initiate] Email send warning:", emailErr.message);
          await logHookEvent({
            hookType: "email_admin",
            entityType: "registration",
            entityId: recordId,
            recipient: adminRecipients.join(", "),
            status: "failed",
            details: emailErr.message,
          });
        }
      } else {
        await logHookEvent({
          hookType: "email_admin",
          entityType: "registration",
          entityId: recordId,
          recipient: adminRecipients.join(", ") || "N/A",
          status: "skipped",
          details: "EMAIL_USER/EMAIL_PASS or TO_EMAIL not configured",
        });
      }
    }

    const responseData = {
      recordId,
      message: isNew ? "Lead captured and email sent" : "Lead already captured",
      duplicate: !isNew,
    };

    const now = Date.now();
    for (const k of keys) {
      recentInitiations.set(k, { recordId, timestamp: now });
    }
    cleanupInFlight(keys);
    resolveInFlight(responseData);

    return NextResponse.json(responseData);
  } catch (error) {
    console.error("[register/initiate] Execution failed:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process request" },
      { status: 500 }
    );
  }
}
