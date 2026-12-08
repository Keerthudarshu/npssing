import nodemailer from "nodemailer";
import { validateName } from "../../lib/nameValidation.js";
import { escapeHtml } from "../../lib/htmlEscape.js";
import {
  createEnquiry,
  findRecentDuplicateEnquiry,
  logHookEvent,
} from "../../lib/db.js";

const inFlightRequests = new Map();
const recentSubmissions = new Map();
const DEDUP_WINDOW_MS = 120 * 1000;

function cleanupExpiredSubmissions() {
  const now = Date.now();
  for (const [key, entry] of recentSubmissions.entries()) {
    if (now - entry.timestamp > DEDUP_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
}

function cleanupInFlight(keys) {
  for (const k of keys) {
    inFlightRequests.delete(k);
  }
}

function getDedupKeys(data) {
  const keys = [];
  if (data.idempotencyKey && typeof data.idempotencyKey === "string" && data.idempotencyKey.trim()) {
    keys.push(`key_${data.idempotencyKey.trim()}`);
  }

  const phone = (data.phoneNumber || data.mobile || data.phone || "")
    .toString()
    .replace(/\D/g, "")
    .slice(-10);
  const child = (data.childName || "").toString().toLowerCase().trim().replace(/\s+/g, " ");
  const grade = (data.grade || "").toString().toLowerCase().trim();
  const source = (data.source || "Website").toString().trim();

  if (phone) {
    keys.push(`sig_${source}_${phone}_${child}_${grade}`);
  }

  return keys;
}

async function checkAirtableDuplicate(phone, childName, grade, idempotencyKey) {
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME;
  const pat = process.env.AIRTABLE_PAT;

  if (!baseId || !tableName || !pat) return false;

  try {
    if (idempotencyKey && typeof idempotencyKey === "string") {
      const cleanKey = idempotencyKey.trim().replace(/['"\\]/g, "");
      if (cleanKey) {
        const formula = `FIND('${cleanKey}', {Message})`;
        const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?filterByFormula=${encodeURIComponent(formula)}&maxRecords=1`;
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${pat}` },
          signal: AbortSignal.timeout(4000),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.records && data.records.length > 0) {
            return true;
          }
        }
      }
    }

    if (phone) {
      const cleanPhone = phone.toString().replace(/\D/g, "").slice(-10);
      if (cleanPhone.length === 10) {
        const formula = `{Phone Number} = '${cleanPhone}'`;
        const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?filterByFormula=${encodeURIComponent(formula)}&maxRecords=3&sort[0][field]=Timestamp&sort[0][direction]=desc`;
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${pat}` },
          signal: AbortSignal.timeout(4000),
        });
        if (res.ok) {
          const data = await res.json();
          const now = Date.now();
          const normalizedChild = (childName || "").toLowerCase().trim();
          const normalizedGrade = (grade || "").toLowerCase().trim();

          for (const rec of data.records || []) {
            const created = new Date(rec.createdTime || rec.fields?.Timestamp).getTime();
            if (!isNaN(created) && now - created < DEDUP_WINDOW_MS) {
              const recChild = (rec.fields?.["Child Name"] || "").toLowerCase().trim();
              const recGrade = (rec.fields?.["Grade Applying"] || "").toLowerCase().trim();
              if (recChild === normalizedChild && recGrade === normalizedGrade) {
                return true;
              }
            }
          }
        }
      }
    }
  } catch (err) {
    console.warn("[contactEmail] Airtable persistent duplicate check notice:", err.message);
  }

  return false;
}

export async function POST(req) {
  try {
    const data = await req.json();

    const parentName = data.parentName || data.name || "";
    const parentCheck = validateName(parentName, "Parent's Name");
    if (!parentCheck.isValid) {
      return new Response(JSON.stringify({ error: parentCheck.error }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (data.source === "Contact Us Page" || data.childName !== undefined) {
      const childName = data.childName || "";
      const childCheck = validateName(childName, "Child's Name");
      if (!childCheck.isValid) {
        return new Response(JSON.stringify({ error: childCheck.error }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    cleanupExpiredSubmissions();
    const dedupKeys = getDedupKeys(data);

    const isRecentInMemory = dedupKeys.some((k) => recentSubmissions.has(k));
    if (isRecentInMemory) {
      return new Response(
        JSON.stringify({
          message: "Enquiry already received! Our admissions team will get in touch shortly.",
          duplicate: true,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const existingInFlightPromise = dedupKeys
      .map((k) => inFlightRequests.get(k))
      .find(Boolean);

    if (existingInFlightPromise) {
      try {
        await existingInFlightPromise;
        return new Response(
          JSON.stringify({
            message: "Enquiry already processed! Our admissions team will get in touch shortly.",
            duplicate: true,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      } catch {
        console.warn(`[contactEmail] In-flight request failed, allowing fresh attempt.`);
      }
    }

    let resolveInFlight, rejectInFlight;
    const inFlightPromise = new Promise((resolve, reject) => {
      resolveInFlight = resolve;
      rejectInFlight = reject;
    });
    inFlightPromise.catch(() => {});
    for (const k of dedupKeys) {
      inFlightRequests.set(k, inFlightPromise);
    }

    // Check DB and Airtable for duplicates
    try {
      const phone = data.phoneNumber || data.mobile || data.phone;
      const isDbDup = await findRecentDuplicateEnquiry(phone, data.childName, data.grade, DEDUP_WINDOW_MS);
      const isAirtableDup =
        isDbDup ||
        (await checkAirtableDuplicate(phone, data.childName, data.grade, data.idempotencyKey));

      if (isAirtableDup) {
        for (const k of dedupKeys) {
          recentSubmissions.set(k, { timestamp: Date.now() });
        }
        cleanupInFlight(dedupKeys);
        resolveInFlight(true);
        return new Response(
          JSON.stringify({
            message: "Enquiry already received! Our admissions team will get in touch shortly.",
            duplicate: true,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
    } catch (checkErr) {
      console.warn("[contactEmail] Duplicate check error:", checkErr);
    }

    const cleanIdempotencyKey =
      data.idempotencyKey && typeof data.idempotencyKey === "string"
        ? data.idempotencyKey.trim().replace(/['"\\]/g, "")
        : null;

    const uniqueRef = cleanIdempotencyKey
      ? `ENQ_${cleanIdempotencyKey.slice(-8).toUpperCase()}`
      : `ENQ_${Date.now().toString(36).toUpperCase()}_${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    const dateFormatted = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const applicantDisplay = data.childName
      ? `${data.childName.trim()} (${data.grade || "General"})`
      : data.parentName || data.name
      ? `${(data.parentName || data.name).trim()} (${data.grade || "General"})`
      : data.grade || "General";

    // 1. Save to SQLite Database FIRST so no enquiry is ever lost
    let emailSent = false;
    let airtableRecordId = null;

    // 2. Send Email Notification Hook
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

        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: adminRecipients,
          subject: `New Admission Enquiry - ${applicantDisplay} [Ref: #${uniqueRef}] - ${dateFormatted}`,
          headers: {
            "X-Entity-Ref-ID": uniqueRef,
          },
          html: `
            <h2>New Admission Enquiry Submission</h2>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 15px 0;" />
            <p><strong>Enquiry Reference:</strong> <code>#${escapeHtml(uniqueRef)}</code></p>
            <p><strong>Received At:</strong> ${escapeHtml(dateFormatted)} IST</p>
            <p><strong>Parent Name:</strong> ${escapeHtml(data.parentName || data.name || "N/A")}</p>
            <p><strong>Child Name:</strong> ${escapeHtml(data.childName || "N/A")}</p>
            <p><strong>Child Date of Birth:</strong> ${escapeHtml(data.childDob || data.dob || "N/A")}</p>
            <p><strong>Grade Applying:</strong> ${escapeHtml(data.grade || "N/A")}</p>
            <p><strong>Phone Number:</strong> ${escapeHtml(data.phoneNumber || data.mobile || data.phone || "N/A")}</p>
            <p><strong>Email Address:</strong> ${escapeHtml(data.email || "N/A")}</p>
            <p><strong>Source:</strong> ${escapeHtml(data.source || "Website Enquiry Form")}</p>
            <p><strong>Message / Comments:</strong> ${escapeHtml(data.message || "N/A")}</p>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      } catch (mailErr) {
        console.warn("[contactEmail] Email warning:", mailErr.message);
      }
    }

    // 3. Optional Airtable CRM Sync
    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableName = process.env.AIRTABLE_TABLE_NAME;
    const pat = process.env.AIRTABLE_PAT;

    if (baseId && tableName && pat) {
      try {
        const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`;
        const sourceTag = `Enquiry from ${data.source || "Website"}`;
        const refTag = `[Ref: ${uniqueRef}]`;
        const rawMessage = data.message ? String(data.message).trim() : "";
        const airtableMessage = rawMessage
          ? `${rawMessage}\n\n${sourceTag} ${refTag}`
          : `${sourceTag} ${refTag}`;

        const atRes = await fetch(airtableUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${pat}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            records: [
              {
                fields: {
                  "Parent Name": data.parentName || data.name || "",
                  "Child Name": data.childName || "N/A",
                  "Child DOB": data.childDob || data.dob || "N/A",
                  "Grade Applying": data.grade || "",
                  "Phone Number": data.phoneNumber || data.mobile || data.phone || "",
                  "Email Address": data.email || "",
                  Message: airtableMessage,
                },
              },
            ],
            typecast: true,
          }),
        });

        if (atRes.ok) {
          const atJson = await atRes.json().catch(() => ({}));
          airtableRecordId = atJson.records?.[0]?.id || null;
        }
      } catch (atErr) {
        console.warn("[contactEmail] Airtable sync notice:", atErr.message);
      }
    }

    // 4. Persist Enquiry in Database
    const enquiry = await createEnquiry({
      refCode: uniqueRef,
      idempotencyKey: cleanIdempotencyKey,
      parentName: (data.parentName || data.name || "").trim(),
      childName: (data.childName || "N/A").trim(),
      childDob: data.childDob || data.dob || "N/A",
      grade: data.grade || "",
      phone: data.phoneNumber || data.mobile || data.phone || "",
      email: data.email || "",
      message: data.message || "",
      source: data.source || "Website Enquiry Form",
      mobileVerified: Boolean(data.mobileVerified),
      emailSent,
      airtableRecordId,
    });

    await logHookEvent({
      hookType: "email_admin",
      entityType: "enquiry",
      entityId: enquiry.id,
      recipient: adminRecipients.join(", ") || "N/A",
      status: emailSent
        ? "sent"
        : process.env.EMAIL_USER && process.env.EMAIL_PASS
        ? "failed"
        : "skipped",
      details: `Enquiry ${uniqueRef} (${data.source || "Website"})`,
    });

    const now = Date.now();
    for (const k of dedupKeys) {
      recentSubmissions.set(k, { timestamp: now });
    }
    cleanupInFlight(dedupKeys);
    resolveInFlight(true);

    return new Response(
      JSON.stringify({
        message: "Enquiry submitted successfully! Our admissions team will contact you shortly.",
        enquiryId: enquiry.id,
        refCode: uniqueRef,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Submission failed:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to process form. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
