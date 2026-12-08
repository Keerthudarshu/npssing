import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";
import { escapeHtml } from "./htmlEscape.js";
import {
  getRegistrationById,
  findRegistrationByPaymentId,
  logHookEvent,
} from "./db.js";

// In-memory single-flight and fast cache
const inFlightPayments = new Map(); // key -> Promise
const processedPaymentIds = new Set();
const processedEventIds = new Set();

const DATA_DIR = path.join(process.cwd(), ".data");
const LEDGER_FILE = path.join(DATA_DIR, "payment_idempotency.json");

function loadLedger() {
  try {
    if (fs.existsSync(LEDGER_FILE)) {
      const raw = fs.readFileSync(LEDGER_FILE, "utf-8");
      const list = JSON.parse(raw);
      if (Array.isArray(list)) {
        for (const item of list) {
          if (item.paymentId) processedPaymentIds.add(String(item.paymentId).trim());
          if (item.eventId) processedEventIds.add(String(item.eventId).trim());
        }
      }
    }
  } catch (err) {
    console.warn("[paymentIdempotency] Notice loading ledger:", err.message);
  }
}
loadLedger();

function saveToDisk(entry) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    let existing = [];
    if (fs.existsSync(LEDGER_FILE)) {
      try {
        existing = JSON.parse(fs.readFileSync(LEDGER_FILE, "utf-8"));
        if (!Array.isArray(existing)) existing = [];
      } catch {
        existing = [];
      }
    }

    existing.push(entry);

    if (existing.length > 1000) {
      existing = existing.slice(-1000);
    }

    const tmpFile = `${LEDGER_FILE}.${Date.now()}.${Math.random().toString(36).substring(2, 6)}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(existing, null, 2), "utf-8");
    fs.renameSync(tmpFile, LEDGER_FILE);
  } catch (err) {
    console.error("[paymentIdempotency] Failed to write ledger:", err.message);
  }
}

function cleanupInFlight(keys) {
  for (const k of keys) {
    if (k) inFlightPayments.delete(k);
  }
}

export async function claimPayment({ paymentId, eventId, orderId, recordId, channel }) {
  const cleanPaymentId = paymentId ? String(paymentId).trim() : "";
  const cleanEventId = eventId ? String(eventId).trim() : "";

  if (!cleanPaymentId && !cleanEventId) {
    throw new Error("Either paymentId or eventId is required to claim payment processing.");
  }

  if (cleanEventId && processedEventIds.has(cleanEventId)) {
    return {
      shouldProcess: false,
      duplicate: true,
      reason: "event_already_processed",
      paymentId: cleanPaymentId,
      eventId: cleanEventId,
    };
  }

  if (cleanPaymentId && processedPaymentIds.has(cleanPaymentId)) {
    return {
      shouldProcess: false,
      duplicate: true,
      reason: "payment_already_processed",
      paymentId: cleanPaymentId,
      eventId: cleanEventId,
    };
  }

  const lockKeys = [cleanPaymentId, cleanEventId].filter(Boolean);
  const existingInFlight = lockKeys.map((k) => inFlightPayments.get(k)).find(Boolean);

  if (existingInFlight) {
    try {
      await existingInFlight;
    } catch {
      console.warn(`[paymentIdempotency] Peer request failed; allowing fresh claim.`);
    }

    if (cleanPaymentId && processedPaymentIds.has(cleanPaymentId)) {
      return {
        shouldProcess: false,
        duplicate: true,
        reason: "processed_by_concurrent_peer",
        paymentId: cleanPaymentId,
        eventId: cleanEventId,
      };
    }
  }

  let resolveInFlight, rejectInFlight;
  const inFlightPromise = new Promise((resolve, reject) => {
    resolveInFlight = resolve;
    rejectInFlight = reject;
  });
  inFlightPromise.catch(() => {});

  for (const k of lockKeys) {
    inFlightPayments.set(k, inFlightPromise);
  }

  return {
    shouldProcess: true,
    duplicate: false,
    paymentId: cleanPaymentId,
    eventId: cleanEventId,
    release: async (success, extra = {}) => {
      try {
        if (success) {
          if (cleanPaymentId) processedPaymentIds.add(cleanPaymentId);
          if (cleanEventId) processedEventIds.add(cleanEventId);

          saveToDisk({
            paymentId: cleanPaymentId,
            eventId: cleanEventId,
            orderId: orderId || extra.orderId || null,
            recordId: recordId || extra.recordId || null,
            channel: channel || extra.channel || "unknown",
            timestamp: Date.now(),
          });

          resolveInFlight({ success: true, paymentId: cleanPaymentId });
        } else {
          rejectInFlight(new Error("Payment processing aborted"));
        }
      } finally {
        cleanupInFlight(lockKeys);
      }
    },
  };
}

export async function checkAirtablePaidState(recordId, paymentId) {
  try {
    if (recordId) {
      const localRec = await getRegistrationById(recordId);
      if (localRec && localRec.payment_status === "Paid") {
        return {
          isPaid: true,
          recordId: localRec.id,
          paymentId: localRec.payment_id,
          localRecord: localRec,
        };
      }
    }
    if (paymentId) {
      const localByPay = await findRegistrationByPaymentId(paymentId);
      if (localByPay && localByPay.payment_status === "Paid") {
        return {
          isPaid: true,
          recordId: localByPay.id,
          paymentId: localByPay.payment_id,
          localRecord: localByPay,
        };
      }
    }
  } catch (err) {
    console.warn("[paymentIdempotency] Local DB paid check notice:", err.message);
  }

  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
  const pat = process.env.AIRTABLE_PAT;

  if (!baseId || !tableName || !pat) return { isPaid: false };

  try {
    if (recordId && recordId.startsWith("rec")) {
      const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}/${recordId}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${pat}` },
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = await res.json();
        const status = data.fields?.["Payment Status"];
        const curPaymentId = data.fields?.["Payment ID"];
        if (status === "Paid") {
          return {
            isPaid: true,
            recordId: data.id,
            paymentId: curPaymentId,
            fields: data.fields,
          };
        }
      }
    } else if (paymentId) {
      const formula = `{Payment ID} = '${paymentId}'`;
      const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?filterByFormula=${encodeURIComponent(formula)}&maxRecords=1`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${pat}` },
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = await res.json();
        const rec = data.records?.[0];
        if (rec && rec.fields?.["Payment Status"] === "Paid") {
          return {
            isPaid: true,
            recordId: rec.id,
            paymentId,
            fields: rec.fields,
          };
        }
      }
    }
  } catch (err) {
    console.warn("[paymentIdempotency] Airtable paid check error:", err.message);
  }

  return { isPaid: false };
}

export async function sendPaymentConfirmationEmails({
  studentName = "N/A",
  parentName = "N/A",
  grade = "N/A",
  phone = "N/A",
  email = "",
  paymentId = "N/A",
  recordId = "N/A",
  channel = "webhook",
}) {
  const result = {
    adminSent: false,
    parentSent: false,
    totalSent: 0,
    error: null,
  };

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    await logHookEvent({
      hookType: "email_admin",
      entityType: "registration",
      entityId: recordId,
      recipient: [process.env.TO_EMAIL, process.env.TO_EMAIL2].filter(Boolean).join(", ") || "N/A",
      status: "skipped",
      details: `EMAIL_USER/EMAIL_PASS not configured (${channel}, paymentId=${paymentId})`,
    });
    return result;
  }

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
    const payRef = paymentId && paymentId !== "N/A" ? paymentId : recordId || Date.now().toString();
    const adminRecipients = [process.env.TO_EMAIL, process.env.TO_EMAIL2].filter(Boolean);

    const emailPromises = [];

    if (adminRecipients.length > 0) {
      const adminSubject = `Payment Confirmed - ${studentName} (${grade}) [Pay ID: ${paymentId}] - ${dateFormatted}`;
      const adminMailOptions = {
        from: process.env.EMAIL_USER,
        to: adminRecipients,
        subject: adminSubject,
        headers: {
          "X-Entity-Ref-ID": `PAY_${payRef}`,
        },
        html: `
          <div style="font-family: Arial, sans-serif; color: #1f2937; max-width: 600px; padding: 20px;">
            <h2 style="color: #0D1D85; margin-bottom: 5px;">Admission Fee Payment Confirmed</h2>
            <p style="color: #4b5563; font-size: 13px; margin-top: 0;">Verified via ${escapeHtml(channel)} at ${escapeHtml(dateFormatted)} IST</p>
            <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 15px 0;" />
            <p><strong>Student Name:</strong> ${escapeHtml(studentName)}</p>
            <p><strong>Parent Name:</strong> ${escapeHtml(parentName)}</p>
            <p><strong>Grade:</strong> ${escapeHtml(grade)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email || "N/A")}</p>
            <p><strong>Payment Status:</strong> Paid (₹500)</p>
            <p><strong>Payment ID:</strong> ${escapeHtml(paymentId)}</p>
            <p><strong>Record ID:</strong> ${escapeHtml(recordId || "N/A")}</p>
          </div>
        `,
      };

      emailPromises.push(
        transporter
          .sendMail(adminMailOptions)
          .then(async () => {
            result.adminSent = true;
            result.totalSent += 1;
            await logHookEvent({
              hookType: "email_admin",
              entityType: "registration",
              entityId: recordId,
              recipient: adminRecipients.join(", "),
              status: "sent",
              details: `Payment confirmation sent (${paymentId})`,
            });
          })
          .catch(async (err) => {
            await logHookEvent({
              hookType: "email_admin",
              entityType: "registration",
              entityId: recordId,
              recipient: adminRecipients.join(", "),
              status: "failed",
              details: err.message,
            });
          })
      );
    }

    if (email && typeof email === "string" && email.includes("@")) {
      const parentMailOptions = {
        from: process.env.EMAIL_USER,
        to: email.trim(),
        subject: `Admission Application Fee Payment Successful - ${studentName} (${grade}) [Ref: ${paymentId}]`,
        headers: {
          "X-Entity-Ref-ID": `RCPT_${payRef}`,
        },
        html: `
          <div style="font-family: Arial, sans-serif; color: #0D1D85; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px;">
            <h2 style="color: #0D1D85; margin-bottom: 5px;">National Public School Singanayakanahalli</h2>
            <p style="color: #666; font-size: 14px; margin-top: 0;">Academic Year 2027–28</p>
            <hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />
            <div style="background-color: #f4fbf7; border: 1px solid #b7eb8f; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #274916; margin: 0 0 5px 0;">Payment Receipt & Registration Confirmed</h3>
              <p style="color: #274916; margin: 0; font-size: 14px;">We have successfully received your admission application fee of <strong>₹500</strong>.</p>
            </div>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 25px;">
              <tr><td style="padding: 8px 0; color: #555;">Student Name:</td><td style="padding: 8px 0; font-weight: bold; color: #0D1D85;">${escapeHtml(studentName)}</td></tr>
              <tr><td style="padding: 8px 0; color: #555;">Grade Applying:</td><td style="padding: 8px 0; font-weight: bold; color: #0D1D85;">${escapeHtml(grade)}</td></tr>
              <tr><td style="padding: 8px 0; color: #555;">Parent Name:</td><td style="padding: 8px 0; font-weight: bold; color: #0D1D85;">${escapeHtml(parentName)}</td></tr>
              <tr><td style="padding: 8px 0; color: #555;">Payment ID:</td><td style="padding: 8px 0; font-weight: bold; color: #0D1D85;">${escapeHtml(paymentId)}</td></tr>
              <tr><td style="padding: 8px 0; color: #555;">Amount Paid:</td><td style="padding: 8px 0; font-weight: bold; color: #2e7d32;">₹500.00</td></tr>
            </table>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_BASE_URL || "https://npssing.com"}/application-form?recordId=${encodeURIComponent(recordId || "")}&paymentId=${encodeURIComponent(paymentId || "")}" 
                 style="background-color: #0D1D85; color: white; padding: 12px 28px; border-radius: 25px; text-decoration: none; font-weight: bold; font-size: 14px; display: inline-block;">
                Complete Detailed Application Form &rarr;
              </a>
            </div>
            <p style="font-size: 12px; color: #777; margin-top: 30px; text-align: center;">
              If you have any questions, feel free to reply to this email or contact us at <a href="mailto:info@npssing.com" style="color: #0D1D85;">info@npssing.com</a>.
            </p>
          </div>
        `,
      };

      emailPromises.push(
        transporter
          .sendMail(parentMailOptions)
          .then(async () => {
            result.parentSent = true;
            result.totalSent += 1;
            await logHookEvent({
              hookType: "email_parent",
              entityType: "registration",
              entityId: recordId,
              recipient: email.trim(),
              status: "sent",
              details: `Parent payment receipt sent (${paymentId})`,
            });
          })
          .catch(async (err) => {
            await logHookEvent({
              hookType: "email_parent",
              entityType: "registration",
              entityId: recordId,
              recipient: email.trim(),
              status: "failed",
              details: err.message,
            });
          })
      );
    }

    await Promise.all(emailPromises);
  } catch (err) {
    console.error(`[paymentIdempotency] Email sending warning:`, err.message);
    result.error = err.message;
  }

  return result;
}
