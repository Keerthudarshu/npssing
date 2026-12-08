import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generatePaymentToken } from "@/app/lib/paymentTokens";
import {
  listPendingRegistrations,
  getRegistrationById,
  updateRegistrationReminder,
  logHookEvent,
} from "@/app/lib/db";

export const dynamic = "force-dynamic";

async function fetchPendingRecords() {
  const localRecords = (await listPendingRegistrations()).map((r) => ({
    id: r.id,
    createdTime: r.created_at,
    sourceDb: "sqlite",
    airtableRecordId: r.airtable_record_id,
    fields: {
      "Payment Status": r.payment_status,
      "Student Name": r.student_name,
      "Parent Name": r.parent_name,
      "Grade Applying": r.grade,
      "Phone Number": r.phone,
      "Email Address": r.email,
      "Reminder 1 Sent": Boolean(r.reminder_1_sent),
      "Reminder 2 Sent": Boolean(r.reminder_2_sent),
    },
  }));

  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
  const pat = process.env.AIRTABLE_PAT;

  if (!baseId || !tableName || !pat) {
    return localRecords;
  }

  const seenIds = new Set(
    localRecords.flatMap((r) => [r.id, r.airtableRecordId].filter(Boolean))
  );

  let offset = null;
  const filterFormula = "NOT({Payment Status} = 'Paid')";

  try {
    do {
      let url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?filterByFormula=${encodeURIComponent(filterFormula)}&pageSize=100`;
      if (offset) url += `&offset=${offset}`;

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${pat}` },
        cache: "no-store",
      });
      if (!res.ok) break;
      const data = await res.json();
      for (const rec of data.records || []) {
        if (!seenIds.has(rec.id)) {
          localRecords.push(rec);
        }
      }
      offset = data.offset;
    } while (offset);
  } catch (err) {
    console.warn("[cron/payment-reminders] Airtable fetch notice:", err.message);
  }

  return localRecords;
}

async function fetchSingleRecord(recordId) {
  const local = await getRegistrationById(recordId);
  if (local) {
    return {
      id: local.id,
      createdTime: local.created_at,
      airtableRecordId: local.airtable_record_id,
      fields: {
        "Payment Status": local.payment_status,
        "Student Name": local.student_name,
        "Parent Name": local.parent_name,
        "Grade Applying": local.grade,
        "Phone Number": local.phone,
        "Email Address": local.email,
        "Reminder 1 Sent": Boolean(local.reminder_1_sent),
        "Reminder 2 Sent": Boolean(local.reminder_2_sent),
      },
    };
  }

  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
  const pat = process.env.AIRTABLE_PAT;

  const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}/${recordId}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${pat}` },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Record ${recordId} not found`);
  }

  return await res.json();
}

async function sendWhatsAppReminder({ phone, parentName, studentName, paymentUrl, recordId }) {
  const interaktKey = process.env.INTERAKT_KEY;
  if (!interaktKey) {
    return { success: false, error: "INTERAKT_KEY is not configured" };
  }

  const cleanPhone = phone ? phone.toString().replace(/\D/g, "") : "";
  const normalizedPhone =
    cleanPhone.length === 12 && cleanPhone.startsWith("91")
      ? cleanPhone.slice(2)
      : cleanPhone;

  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    return { success: false, error: `Invalid 10-digit mobile number: ${phone}` };
  }

  const templateName = process.env.INTERAKT_REMINDER_TEMPLATE || "nps_admission_reminder";
  const authHeader = interaktKey.startsWith("Basic ")
    ? interaktKey
    : `Basic ${interaktKey.trim()}`;

  const payload = {
    countryCode: "+91",
    phoneNumber: normalizedPhone,
    type: "Template",
    template: {
      name: templateName,
      languageCode: "en",
      bodyValues: [
        parentName && parentName !== "N/A" ? parentName : "Parent",
        studentName || "Applicant",
        paymentUrl,
      ],
    },
  };

  try {
    const res = await fetch("https://api.interakt.ai/v1/public/message/", {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok || (data.result === false && !data.id)) {
      await logHookEvent({
        hookType: "whatsapp_reminder",
        entityType: "registration",
        entityId: recordId,
        recipient: normalizedPhone,
        status: "failed",
        details: data.message || data.error || "Interakt error",
      });
      return { success: false, error: data.message || data.error || "Interakt API error" };
    }

    await logHookEvent({
      hookType: "whatsapp_reminder",
      entityType: "registration",
      entityId: recordId,
      recipient: normalizedPhone,
      status: "sent",
      details: `WhatsApp reminder sent (id=${data.id})`,
    });
    return { success: true, id: data.id };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

async function sendEmailReminder({
  email,
  parentName,
  studentName,
  grade,
  paymentUrl,
  reminderNumber,
  recordId,
}) {
  if (!email || !email.includes("@")) {
    return { success: false, error: `Invalid email address: ${email}` };
  }

  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass) {
    return { success: false, error: "Email SMTP credentials are not configured" };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const isSecondReminder = reminderNumber === 2;
  const subject = isSecondReminder
    ? `Final Reminder: Complete Admission Registration for ${studentName} - NPS Singanayakanahalli`
    : `Action Required: Complete Admission Registration for ${studentName} - NPS Singanayakanahalli`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${subject}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f6fa; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #2d3748;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f6fa; padding: 30px 15px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); max-width: 600px; width: 100%;">
              <tr>
                <td style="background: linear-gradient(135deg, #0e1e38 0%, #1a365d 100%); padding: 32px 30px; text-align: center;">
                  <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700;">NATIONAL PUBLIC SCHOOL</h1>
                  <p style="color: #cbd5e1; margin: 6px 0 0 0; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase;">Singanayakanahalli, Bangalore</p>
                  <div style="display: inline-block; margin-top: 14px; background-color: rgba(255,255,255,0.12); padding: 5px 14px; border-radius: 20px; color: #fbd38d; font-size: 12px; font-weight: 600;">
                    ${isSecondReminder ? "Final Notice: Application Fee Pending" : "Admissions Notice: Action Required"}
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding: 36px 32px;">
                  <p style="font-size: 16px; line-height: 1.6; margin: 0 0 16px 0;">Dear <strong>${parentName && parentName !== "N/A" ? parentName : "Parent / Guardian"}</strong>,</p>
                  <p style="font-size: 15px; line-height: 1.6; margin: 0 0 24px 0; color: #4a5568;">
                    We noticed that you initiated the admission registration for <strong>${studentName}</strong> (${grade || "Admission"}), but the application fee payment of ₹500 is currently pending.
                  </p>
                  <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                    <tr>
                      <td align="center">
                        <a href="${paymentUrl}" target="_blank" style="background: #1a365d; color: #ffffff; text-decoration: none; padding: 14px 34px; border-radius: 8px; font-size: 16px; font-weight: 700; display: inline-block;">
                          Complete Payment Now (₹500) &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                  <p style="font-size: 12px; color: #718096; text-align: center; word-break: break-all;">
                    Or copy this link: <a href="${paymentUrl}" style="color: #2b6cb0;">${paymentUrl}</a>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: `"NPS Singanayakanahalli Admissions" <${user}>`,
      to: email,
      subject,
      html,
    });
    await logHookEvent({
      hookType: "email_reminder",
      entityType: "registration",
      entityId: recordId,
      recipient: email,
      status: "sent",
      details: `Reminder #${reminderNumber} sent`,
    });
    return { success: true };
  } catch (err) {
    await logHookEvent({
      hookType: "email_reminder",
      entityType: "registration",
      entityId: recordId,
      recipient: email,
      status: "failed",
      details: err.message,
    });
    return { success: false, error: err.message };
  }
}

async function updateReminderTracking(record, reminderNumber) {
  try {
    await updateRegistrationReminder(record.id, reminderNumber);
  } catch (err) {
    console.warn("[cron/payment-reminders] Local DB reminder update notice:", err.message);
  }

  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
  const pat = process.env.AIRTABLE_PAT;
  const targetAirtableId = record.airtableRecordId || (record.id?.startsWith("rec") ? record.id : null);

  if (!baseId || !tableName || !pat || !targetAirtableId) {
    return true;
  }

  const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}/${targetAirtableId}`;
  const nowIso = new Date().toISOString();
  const fields =
    reminderNumber === 1
      ? { "Reminder 1 Sent": true, "Reminder 1 Timestamp": nowIso }
      : { "Reminder 1 Sent": true, "Reminder 2 Sent": true, "Reminder 2 Timestamp": nowIso };

  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${pat}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ typecast: true, fields }),
  });

  return res.ok;
}

async function handleReminders(req) {
  const startTime = Date.now();

  try {
    const url = new URL(req.url);
    const searchParams = url.searchParams;

    const cronSecret = process.env.CRON_SECRET;
    const authHeader = req.headers.get("authorization");
    const secretQuery = searchParams.get("secret");

    const isAuthorized =
      !cronSecret ||
      (authHeader && authHeader.replace(/^Bearer\s+/i, "") === cronSecret) ||
      secretQuery === cronSecret;

    if (!isAuthorized) {
      return NextResponse.json(
        { error: "Unauthorized. Missing or invalid cron secret token." },
        { status: 401 }
      );
    }

    const isDryRun = searchParams.get("dryRun") === "true";
    const testRecordId = searchParams.get("testRecordId");
    const forceReminder = searchParams.get("forceReminder")
      ? parseInt(searchParams.get("forceReminder"), 10)
      : null;

    let baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const reqOrigin = url.origin;
    if (baseUrl.includes("localhost") && reqOrigin && !reqOrigin.includes("localhost")) {
      baseUrl = reqOrigin;
    }

    let records = [];
    if (testRecordId) {
      const single = await fetchSingleRecord(testRecordId);
      records = [single];
    } else {
      records = await fetchPendingRecords();
    }

    const summary = {
      scanned: records.length,
      reminder1Sent: 0,
      reminder2Sent: 0,
      skipped: 0,
      errors: [],
      details: [],
    };

    const now = Date.now();

    for (const record of records) {
      const { id, createdTime, fields = {} } = record;
      const status = fields["Payment Status"];
      const studentName = fields["Student Name"] || "Applicant";
      const parentName = fields["Parent Name"] || "Parent";
      const grade = fields["Grade Applying"] || "";
      const phone = fields["Phone Number"];
      const email = fields["Email Address"];

      if (status === "Paid" && !testRecordId) {
        summary.skipped++;
        summary.details.push({ id, studentName, reason: "Already paid" });
        continue;
      }

      const createdMs = createdTime ? new Date(createdTime).getTime() : now;
      const elapsedHours = (now - createdMs) / (1000 * 60 * 60);

      const r1Sent = Boolean(fields["Reminder 1 Sent"]);
      const r2Sent = Boolean(fields["Reminder 2 Sent"]);

      let targetReminder = null;
      if (forceReminder === 1 || forceReminder === 2) {
        targetReminder = forceReminder;
      } else if (elapsedHours >= 24 && !r2Sent) {
        targetReminder = 2;
      } else if (elapsedHours >= 1 && elapsedHours < 24 && !r1Sent) {
        targetReminder = 1;
      }

      if (!targetReminder) {
        summary.skipped++;
        continue;
      }

      const token = generatePaymentToken(id, 72);
      const paymentUrl = `${baseUrl}/admission/pay?token=${token}`;

      if (isDryRun) {
        summary[targetReminder === 1 ? "reminder1Sent" : "reminder2Sent"]++;
        summary.details.push({ id, studentName, targetReminder, dryRun: true, paymentUrl });
        continue;
      }

      const [waResult, emailResult] = await Promise.all([
        sendWhatsAppReminder({ phone, parentName, studentName, paymentUrl, recordId: id }),
        sendEmailReminder({
          email,
          parentName,
          studentName,
          grade,
          paymentUrl,
          reminderNumber: targetReminder,
          recordId: id,
        }),
      ]);

      await updateReminderTracking(record, targetReminder);

      if (targetReminder === 1) summary.reminder1Sent++;
      if (targetReminder === 2) summary.reminder2Sent++;

      summary.details.push({
        id,
        studentName,
        targetReminder,
        whatsapp: waResult,
        email: emailResult,
      });
    }

    return NextResponse.json({
      success: true,
      durationMs: Date.now() - startTime,
      summary,
    });
  } catch (err) {
    console.error("Cron Payment Reminders Fatal Error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Unexpected error" },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  return handleReminders(req);
}

export async function POST(req) {
  return handleReminders(req);
}
