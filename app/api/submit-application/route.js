import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import path from "path";
import fs from "fs";
import {
  generateApplicationHtml,
  resolveEmailLogoUrl,
  sanitizePdfAttachments,
  getAttachmentAuditMeta,
} from "@/app/lib/generateApplicationHtml";
import { claimApplicationSubmission } from "@/app/lib/applicationIdempotency";
import {
  getRegistrationById,
  createDetailedApplication,
  updateApplicationEmailStatus,
  logHookEvent,
} from "@/app/lib/db";

export const maxDuration = 60;

function resolveBrowserExecutableSync() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }

  if (process.platform === "win32") {
    const winCandidates = [
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
      "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    ];
    const found = winCandidates.find((p) => fs.existsSync(p));
    if (found) return found;
  }

  return null;
}

async function generatePdfBuffer(htmlContent) {
  const isWindows = process.platform === "win32";
  const isLocal = isWindows || process.env.NODE_ENV === "development";

  let executablePath = resolveBrowserExecutableSync();
  if (!executablePath && !isWindows) {
    const candidatePaths = [
      path.join(process.cwd(), "node_modules/@sparticuz/chromium/bin"),
      path.join(process.cwd(), ".next/server/bin"),
    ];
    const binPath = candidatePaths.find((p) => fs.existsSync(p));
    executablePath = await chromium.executablePath(binPath);
  }

  if (!executablePath) {
    throw new Error("No Chromium/Chrome executable found for PDF generation.");
  }

  const browser = await puppeteer.launch({
    args: isLocal
      ? ["--no-sandbox", "--disable-setuid-sandbox"]
      : chromium.args,
    defaultViewport: chromium.defaultViewport,
    executablePath,
    headless: isLocal ? true : "shell",
  });

  try {
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });
    return await page.pdf({
      format: "A4",
      margin: { top: "10mm", bottom: "10mm", left: "10mm", right: "10mm" },
      printBackground: true,
    });
  } finally {
    await browser.close();
  }
}

export async function POST(req) {
  try {
    const data = await req.json();

    const recordId = (data.recordId || data.registrationId || "").toString().trim();
    const paymentId = (data.paymentId || data.razorpay_payment_id || "").toString().trim();

    if (!recordId) {
      return NextResponse.json(
        { error: "Registration ID is required. Please provide a valid registration reference." },
        { status: 400 }
      );
    }

    if (!paymentId) {
      return NextResponse.json(
        { error: "Payment ID is required. Please provide a valid payment reference." },
        { status: 400 }
      );
    }

    if (paymentId.startsWith("pending_")) {
      return NextResponse.json(
        { error: "Payment is pending. Application cannot be submitted until fee payment is completed." },
        { status: 402 }
      );
    }

    // 1. Verify registration record in DB first, fallback to Airtable
    let regFields = null;
    const localRec = await getRegistrationById(recordId);

    if (localRec) {
      regFields = {
        paymentStatus: (localRec.payment_status || "").toString().trim(),
        paymentId: (localRec.payment_id || "").toString().trim(),
        studentName: localRec.student_name || "",
        grade: localRec.grade || "",
        parentName: localRec.parent_name || "",
        email: localRec.email || "",
      };
    } else {
      const baseId = process.env.AIRTABLE_BASE_ID;
      const tableName = process.env.AIRTABLE_REGISTER_TABLE_NAME;
      const pat = process.env.AIRTABLE_PAT;

      if (!baseId || !tableName || !pat) {
        return NextResponse.json(
          { error: "Invalid registration ID. Registration record not found." },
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
          { error: "Invalid registration ID. Registration record not found." },
          { status: 404 }
        );
      }

      const record = await airtableRes.json();
      const fields = record.fields || {};
      regFields = {
        paymentStatus: (fields["Payment Status"] || "").toString().trim(),
        paymentId: (fields["Payment ID"] || "").toString().trim(),
        studentName: fields["Student Name"] || "",
        grade: fields["Grade Applying"] || "",
        parentName: fields["Parent Name"] || "",
        email: fields["Email Address"] || "",
      };
    }

    if (regFields.paymentStatus === "Pending") {
      return NextResponse.json(
        { error: "Payment is pending. Application cannot be submitted until fee payment is completed." },
        { status: 402 }
      );
    }

    if (regFields.paymentStatus === "Failed") {
      return NextResponse.json(
        { error: "Payment has failed or was cancelled. Application cannot be submitted." },
        { status: 402 }
      );
    }

    if (regFields.paymentStatus !== "Paid") {
      return NextResponse.json(
        { error: `Payment is not completed (status: ${regFields.paymentStatus || "unpaid"}). Application cannot be submitted.` },
        { status: 402 }
      );
    }

    if (!regFields.paymentId || regFields.paymentId !== paymentId) {
      return NextResponse.json(
        { error: "Payment ID mismatch. The provided payment ID does not match the registration record." },
        { status: 400 }
      );
    }

    // 2. Idempotency check
    const claim = await claimApplicationSubmission({ recordId, paymentId });
    if (!claim.shouldProcess) {
      return NextResponse.json(
        {
          message: "Application already submitted successfully!",
          duplicate: true,
          recordId,
        },
        { status: 200 }
      );
    }

    // 3. Persist Detailed Application into Database
    const { application } = await createDetailedApplication({
      ...data,
      recordId,
      paymentId,
    });

    // 4. Generate PDF Buffer (using Base64 logo solely for offline headless Chrome rendering)
    const safeName = (data.fullName || regFields.studentName || "Applicant")
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_]/g, "");
    const safeClass = (data.classApplying || regFields.grade || "Class")
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_]/g, "");
    const uniqueFilename = `${safeName}_${safeClass}_${Date.now()}`;

    const logoFilePath = path.join(process.cwd(), "public", "assets", "logo", "logo.png");
    let logoBase64 = "";
    if (fs.existsSync(logoFilePath)) {
      try {
        const logoBuffer = fs.readFileSync(logoFilePath);
        logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;
      } catch (err) {
        console.warn("Could not read local logo file:", err.message);
      }
    }

    const pdfFormHtml = generateApplicationHtml(data, logoBase64);
    let pdfBuffer = null;
    try {
      const pdfFullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <style>
    body { font-family: 'Times New Roman', serif; margin: 0; padding: 0; color: #000; }
  </style>
</head>
<body>
  <div style="max-width: 800px; margin: 0 auto; line-height: 1.2;">
    ${pdfFormHtml}
  </div>
</body>
</html>`;
      pdfBuffer = await generatePdfBuffer(pdfFullHtml);
    } catch (pdfErr) {
      console.error("PDF generation notice:", pdfErr.message);
    }

    // 5. Dispatch Confirmation Emails with strict PDF-only attachments
    const adminRecipients = [process.env.TO_EMAIL, process.env.TO_EMAIL2].filter(Boolean);
    let emailSent = false;

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        const rawAttachments = pdfBuffer
          ? [
              {
                filename: `${uniqueFilename}.pdf`,
                content: Buffer.from(pdfBuffer),
                contentType: "application/pdf",
              },
            ]
          : [];

        const schoolAttachments = sanitizePdfAttachments(rawAttachments);
        const schoolAttachmentMeta = getAttachmentAuditMeta(schoolAttachments);

        // Hosted HTTPS logo URL in email HTML (no CID / no inline MIME image attachment)
        const emailLogoSrc = resolveEmailLogoUrl(process.env.NEXT_PUBLIC_BASE_URL);
        const emailFormHtml = generateApplicationHtml(data, emailLogoSrc);

        if (adminRecipients.length > 0) {
          console.log(
            "[submit-application] Pre-send school email attachment audit:",
            JSON.stringify(schoolAttachmentMeta)
          );

          const schoolMailOptions = {
            from: process.env.EMAIL_USER,
            to: adminRecipients,
            subject: `New Application Received: ${data.fullName || regFields.studentName || "Applicant"} (Paid: ${paymentId})`,
            headers: {
              "X-Entity-Ref-ID": `APP_${paymentId}`,
            },
            html: `
              <div style="font-family: 'Times New Roman', serif; max-width: 850px; margin: 0 auto; color: #000; line-height: 1.2;">
                <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; padding: 12px; margin-bottom: 20px; font-family: Arial, sans-serif; border-radius: 6px;">
                  <strong style="color: #166534;">Verified Paid Application:</strong> Application Fee ₹500 verified (Payment ID: <code>${paymentId}</code>, Record ID: <code>${recordId}</code>, Application ID: <code>${application?.id || ""}</code>).
                </div>
                ${
                  schoolAttachments.length > 0
                    ? `<div style="background-color: #f8f9fa; border: 1px dashed #ccc; padding: 10px; margin-bottom: 20px; text-align: center; font-family: Arial, sans-serif;">
                         <strong>Office Action:</strong> Open the attached <b>.pdf</b> file to print the official formatted version of this application.
                       </div>`
                    : ""
                }
                ${emailFormHtml}
              </div>
            `,
            attachments: schoolAttachments,
          };

          const info = await transporter.sendMail(schoolMailOptions);
          if (info && info.messageId) {
            emailSent = true;
            await updateApplicationEmailStatus(application?.id, true);
            await logHookEvent({
              hookType: "email_admin",
              entityType: "application",
              entityId: application?.id || recordId,
              recipient: adminRecipients.join(", "),
              status: "sent",
              details: JSON.stringify({
                messageId: info.messageId,
                attachments: schoolAttachmentMeta,
              }),
            });
          }
        }

        const parentEmail = data.fatherEmail || data.motherEmail || regFields.email;
        const parentName = data.fatherName || data.motherName || regFields.parentName || "Parent";

        if (parentEmail && parentEmail.includes("@")) {
          const parentAttachments = sanitizePdfAttachments(rawAttachments);
          const parentAttachmentMeta = getAttachmentAuditMeta(parentAttachments);

          console.log(
            "[submit-application] Pre-send parent email attachment audit:",
            JSON.stringify(parentAttachmentMeta)
          );

          const acknowledgementOptions = {
            from: process.env.EMAIL_USER,
            to: parentEmail.trim(),
            subject: `NPS Singanayakanahalli | Acknowledgement for Registration ${data.fullName || regFields.studentName || ""} | ${data.classApplying || regFields.grade || ""}`,
            headers: {
              "X-Entity-Ref-ID": `ACK_${paymentId}`,
            },
            html: `
              <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <p>Dear ${parentName},</p>
                <p>Thanks for reaching out to NPS Singanayakanahalli!</p>
                <p>We would like to acknowledge the receipt of your detailed admission application. Our coordinators will review your submission and revert shortly.</p>
                ${
                  parentAttachments.length > 0
                    ? `<p>Please find the attached PDF copy of your submitted application form for your records. Please print it out and submit along with the required documents to the school office during verification.</p>`
                    : `<p>Your application details have been received and recorded.</p>`
                }
                <br/>
                <p><strong>Application Reference:</strong> ${application?.id || recordId}</p>
                <p><strong>Payment Reference:</strong> ${paymentId}</p>
                <br/>
                <p>Thanks &amp; Regards,</p>
                <p><strong>NPS Singanayakanahalli Admissions Team</strong></p>
              </div>
            `,
            attachments: parentAttachments,
          };

          await transporter
            .sendMail(acknowledgementOptions)
            .then(async (pInfo) => {
              await logHookEvent({
                hookType: "email_parent",
                entityType: "application",
                entityId: application?.id || recordId,
                recipient: parentEmail.trim(),
                status: "sent",
                details: JSON.stringify({
                  messageId: pInfo?.messageId || null,
                  attachments: parentAttachmentMeta,
                }),
              });
            })
            .catch(async (err) => {
              await logHookEvent({
                hookType: "email_parent",
                entityType: "application",
                entityId: application?.id || recordId,
                recipient: parentEmail.trim(),
                status: "failed",
                details: err.message,
              });
            });
        }
      } catch (mailErr) {
        console.error("[submit-application] Email hook error:", mailErr.message);
        await logHookEvent({
          hookType: "email_admin",
          entityType: "application",
          entityId: application?.id || recordId,
          recipient: adminRecipients.join(", ") || "N/A",
          status: "failed",
          details: mailErr.message,
        });
      }
    } else {
      await logHookEvent({
        hookType: "email_admin",
        entityType: "application",
        entityId: application?.id || recordId,
        recipient: adminRecipients.join(", ") || "N/A",
        status: "skipped",
        details: "EMAIL_USER/EMAIL_PASS not configured; application saved to database",
      });
    }

    await claim.release(true, { studentName: data.fullName || regFields.studentName });

    return NextResponse.json({
      message: emailSent
        ? "Application submitted successfully! Check your email."
        : "Application submitted and saved successfully!",
      duplicate: false,
      applicationId: application?.id,
      recordId,
      paymentId,
    });
  } catch (error) {
    console.error("[submit-application] Submission error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process application" },
      { status: 500 }
    );
  }
}
