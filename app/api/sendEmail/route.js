import nodemailer from "nodemailer";
import { createEnquiry, logHookEvent } from "../../lib/db.js";
import { escapeHtml } from "../../lib/htmlEscape.js";

export async function POST(req) {
  try {
    const data = await req.json();

    const adminRecipients = [process.env.TO_EMAIL, process.env.TO_EMAIL2].filter(Boolean);
    let emailSent = false;

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS && adminRecipients.length > 0) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: adminRecipients,
          subject: "New Admission Form Submission",
          html: `
            <h2>New Admission Form Submission</h2>
            <p><strong>Parent Name:</strong> ${escapeHtml(data.parentName)}</p>
            <p><strong>Grade Applying:</strong> ${escapeHtml(data.grade)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
            <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          `,
        });
        emailSent = true;
      } catch (err) {
        console.warn("[sendEmail] Email warning:", err.message);
      }
    }

    let airtableRecordId = null;
    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableName = process.env.AIRTABLE_TABLE_NAME;
    const pat = process.env.AIRTABLE_PAT;

    if (baseId && tableName && pat) {
      try {
        const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`;
        const res = await fetch(airtableUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${pat}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            records: [
              {
                fields: {
                  "Parent Name": data.parentName,
                  "Grade Applying": data.grade,
                  "Phone Number": data.phone,
                  "Email Address": data.email,
                },
              },
            ],
          }),
        });
        if (res.ok) {
          const j = await res.json().catch(() => ({}));
          airtableRecordId = j.records?.[0]?.id || null;
        }
      } catch (err) {
        console.warn("[sendEmail] Airtable sync notice:", err.message);
      }
    }

    const enquiry = await createEnquiry({
      parentName: data.parentName || "",
      grade: data.grade || "",
      phone: data.phone || "",
      email: data.email || "",
      source: "Admission Enquiry (sendEmail)",
      emailSent,
      airtableRecordId,
    });

    await logHookEvent({
      hookType: "email_admin",
      entityType: "enquiry",
      entityId: enquiry.id,
      recipient: adminRecipients.join(", ") || "N/A",
      status: emailSent ? "sent" : "skipped",
      details: "Admission form enquiry submission",
    });

    return new Response(
      JSON.stringify({ message: "Form processed successfully!", enquiryId: enquiry.id }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Submission failed:", error);
    return new Response(JSON.stringify({ error: "Failed to process form" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
