import fs from "fs";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/adminAuth";
import { getCareerById, getResumeFilePath } from "@/app/lib/db";

export async function GET(_req, context) {
  const session = await isAdminAuthenticated();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const career = await getCareerById(id, { includeData: true });

    if (!career || (!career.resume_path && !career.resume_data)) {
      return NextResponse.json({ error: "Resume not found." }, { status: 404 });
    }

    let fileBuffer = null;
    if (career.resume_data) {
      fileBuffer = Buffer.isBuffer(career.resume_data)
        ? career.resume_data
        : Buffer.from(career.resume_data);
    } else if (career.resume_path) {
      const filePath = getResumeFilePath(career.resume_path);
      if (filePath) {
        fileBuffer = fs.readFileSync(filePath);
      }
    }

    if (!fileBuffer) {
      return NextResponse.json({ error: "Resume file missing." }, { status: 404 });
    }

    const filename = career.resume_filename || "resume.pdf";

    return new Response(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": career.resume_mime || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${filename.replace(/"/g, "")}"`,
      },
    });
  } catch (error) {
    console.error("[admin/resumes] Download error:", error);
    return NextResponse.json({ error: "Failed to download resume." }, { status: 500 });
  }
}
