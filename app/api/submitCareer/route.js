import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { escapeHtml } from "../../lib/htmlEscape.js";
import {
  saveResumeFile,
  createCareerApplication,
  logHookEvent,
} from "../../lib/db.js";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const name = (formData.get("name") || "").toString().trim();
    const gender = (formData.get("gender") || "").toString().trim();
    const applyingFor = (formData.get("applyingFor") || "").toString().trim();
    const qualification = (formData.get("qualification") || "").toString().trim();
    const experience = (formData.get("experience") || "").toString().trim();
    const file = formData.get("resume");

    let attachments = [];
    let resumeFilename = "";
    let resumeMime = "";
    let resumeSize = 0;
    let resumePath = "";
    let resumeData = null;

    if (file && file instanceof Blob && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      resumeFilename = file.name || "resume.pdf";
      resumeMime = file.type || "application/octet-stream";
      resumeSize = buffer.length;
      resumePath = saveResumeFile(resumeFilename, buffer);
      resumeData = buffer;

      attachments.push({
        filename: resumeFilename,
        content: buffer,
      });
    }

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

        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: adminRecipients,
          subject: `New Career Application: ${name} - ${applyingFor}`,
            html: `
            <h2>New Job Application</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Name:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Gender:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(gender)}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Applying For:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(applyingFor)}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Qualification:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(qualification)}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Experience:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(experience)} Years</td>
              </tr>
            </table>
            <p><strong>${resumeFilename ? "Resume is attached to this email." : "No resume file was uploaded."}</strong></p>
          `,
          attachments,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      } catch (mailErr) {
        console.warn("[submitCareer] Email warning:", mailErr.message);
      }
    }

    const career = await createCareerApplication({
      name,
      gender,
      applyingFor,
      qualification,
      experience,
      resumeFilename,
      resumeMime,
      resumeSize,
      resumePath,
      resumeData,
      emailSent,
    });

    await logHookEvent({
      hookType: "email_admin",
      entityType: "career",
      entityId: career.id,
      recipient: adminRecipients.join(", ") || "N/A",
      status: emailSent
        ? "sent"
        : process.env.EMAIL_USER && process.env.EMAIL_PASS
        ? "failed"
        : "skipped",
      details: `Career application from ${name} (${applyingFor})`,
    });

    return NextResponse.json(
      { message: "Application sent successfully!", careerId: career.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Career Submission Error:", error);
    return NextResponse.json(
      { error: "Failed to send application" },
      { status: 500 }
    );
  }
}
