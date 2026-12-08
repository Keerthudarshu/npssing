import { escapeHtml } from "./htmlEscape.js";

function resolveLogoUrl(logoSrc = "") {
  const defaultPublicLogo = "https://www.npssing.com/assets/logo/logo.png";
  if (!logoSrc || typeof logoSrc !== "string") {
    return defaultPublicLogo;
  }
  const trimmed = logoSrc.trim();
  if (trimmed.startsWith("data:image/")) {
    return trimmed;
  }
  // Never emit cid: references in HTML emails (prevents inline MIME attachment behavior)
  if (trimmed.startsWith("cid:")) {
    return defaultPublicLogo;
  }
  if (/^https?:\/\/localhost/i.test(trimmed) || /^https?:\/\/127\.0\.0\.1/i.test(trimmed)) {
    return defaultPublicLogo;
  }
  if (/\.(png|jpe?g|svg|webp|gif)(\?.*)?$/i.test(trimmed)) {
    return trimmed;
  }
  return `${trimmed.replace(/\/+$/, "")}/assets/logo/logo.png`;
}

export function resolveEmailLogoUrl(baseUrl = "") {
  const configured = (baseUrl || "").trim();
  if (
    configured &&
    /^https:\/\//i.test(configured) &&
    !/localhost|127\.0\.0\.1/i.test(configured)
  ) {
    return `${configured.replace(/\/+$/, "")}/assets/logo/logo.png`;
  }
  return "https://www.npssing.com/assets/logo/logo.png";
}

export function sanitizePdfAttachments(attachments = []) {
  if (!Array.isArray(attachments)) return [];
  return attachments.filter((att) => {
    if (!att || !att.content) return false;
    if (att.cid) return false;
    const fname = String(att.filename || "").toLowerCase();
    if (!fname.endsWith(".pdf")) return false;
    if (att.contentType && att.contentType !== "application/pdf") return false;
    return true;
  });
}

export function getAttachmentAuditMeta(attachments = []) {
  return {
    count: attachments.length,
    filenames: attachments.map((a) => a.filename),
    contentTypes: attachments.map((a) => a.contentType || "unknown"),
    hasCid: attachments.some((a) => Boolean(a.cid)),
    hasPng: attachments.some((a) =>
      String(a.filename || "").toLowerCase().endsWith(".png")
    ),
  };
}

export function generateApplicationHtml(data = {}, logoSrc = "") {
  const logoUrl = resolveLogoUrl(logoSrc);
  const esc = (val, fallback = "") => {
    const s = escapeHtml(val);
    return s || fallback;
  };

  return `
    <div style="font-family: 'Times New Roman', serif; max-width: 800px; margin: 0 auto; color: #000; line-height: 1.2; background-color: #ffffff; padding: 10px;">
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 10px;">
        <tr>
          <td style="width: 90px; vertical-align: top;">
            <img src="${escapeHtml(logoUrl)}" style="width: 75px; height: 75px; object-fit: contain;" alt="NPS Logo" />
          </td>
          <td style="text-align: center; vertical-align: top;">
            <h1 style="margin: 0; font-size: 24px; text-transform: uppercase;">National Public School</h1>
            <h2 style="margin: 0; font-size: 15px; text-transform: uppercase;">SINGANAYAKANAHALLI</h2>
            <p style="margin: 4px 0; font-size: 11px;">#95/1, RTO office road, Singanayakanahalli, Yelahanka, Bangalore - 560064</p>
            <h3 style="margin: 8px 0 4px 0; font-weight: bold; text-decoration: underline; text-transform: uppercase; font-size: 16px;">APPLICATION FOR REGISTRATION ONLY</h3>
            <p style="margin: 0; font-size: 11px;">CBSE Affiliation Number - 831003</p>
          </td>
          <td style="width: 95px; vertical-align: top; text-align: right;">
            <div style="width: 90px; height: 110px; border: 1px solid black; font-size: 11px; display: inline-block; text-align: center; line-height: 110px;">
              Photo
            </div>
            <div style="width: 90px; font-size: 7.5px; color: #333; text-align: center; margin-top: 4px; line-height: 1.15; display: inline-block;">
              Please paste the student's photograph in the space provided when submitting the printed form at the school.
            </div>
          </td>
        </tr>
      </table>

      <table style="width: 100%; border-collapse: collapse; font-size: 12px; border: 1px solid black;">
        <tr>
          <td style="border: 1px solid black; padding: 8px; width: 40%; vertical-align: top;">
            <div style="font-weight: bold; margin-bottom: 4px;">Full Name of the Pupil (in block letters)</div>
            <div style="text-transform: uppercase; font-weight: bold; border-bottom: 1px solid black; min-height: 18px;">${esc(data.fullName)}</div>
          </td>
          <td style="border: 1px solid black; padding: 0; width: 40%;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid black;">
                  <b>Date of Birth In figures:</b> ${esc(data.dob)}
                </td>
              </tr>
              <tr>
                <td style="padding: 8px;">
                  <b>In words:</b> <i style="font-size: 11px;">${esc(data.dobWords)}</i>
                </td>
              </tr>
            </table>
          </td>
          <td style="border: 1px solid black; padding: 0; width: 20%;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid black;">
                  <b>Class:</b> ${esc(data.classApplying)}
                </td>
              </tr>
              <tr>
                <td style="padding: 8px;">
                  <b>Year:</b> ${esc(data.year, "2027-28")}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <table style="width: 100%; border-collapse: collapse; text-align: center; font-size: 11px; border-left: 1px solid black; border-right: 1px solid black; border-bottom: 1px solid black;">
        <tr style="background-color: #ffffff; font-weight: bold;">
          <td style="border: 1px solid black; padding: 4px; width: 16.6%;">Place of Birth</td>
          <td style="border: 1px solid black; padding: 4px; width: 16.6%;">Nationality</td>
          <td style="border: 1px solid black; padding: 4px; width: 16.6%;">Religion</td>
          <td style="border: 1px solid black; padding: 4px; width: 16.6%;">Category</td>
          <td style="border: 1px solid black; padding: 4px; width: 16.6%;">Mother Tongue</td>
          <td style="border: 1px solid black; padding: 4px; width: 16.6%;">Gender</td>
        </tr>
        <tr style="height: 30px;">
          <td style="border: 1px solid black; padding: 4px;">${esc(data.placeOfBirth, "-")}</td>
          <td style="border: 1px solid black; padding: 4px;">${esc(data.nationality, "-")}</td>
          <td style="border: 1px solid black; padding: 4px;">${esc(data.religion, "-")}</td>
          <td style="border: 1px solid black; padding: 4px;">${esc(data.category, "-")}</td>
          <td style="border: 1px solid black; padding: 4px;">${esc(data.motherTongue, "-")}</td>
          <td style="border: 1px solid black; padding: 4px;">
            ${data.gender === "M" ? "☑ M &nbsp; ☐ F" : data.gender === "F" ? "☐ M &nbsp; ☑ F" : "☐ M &nbsp; ☐ F"}
          </td>
        </tr>
      </table>

      <div style="height: 10px;"></div>

      <table style="width: 100%; border-collapse: collapse; font-size: 11px; border: 1px solid black;">
        <tr>
          <td style="border: 1px solid black; padding: 8px; width: 50%;">
            <div style="margin-bottom: 8px;">
              <b>Does your child have any disability (Yes / No):</b><br/> ${esc(data.disability, "-")}
            </div>
            <div>
              <b>Any evidence of learning disability (Yes / No):</b><br/> ${esc(data.learningDisability, "-")}
            </div>
          </td>
          <td style="border: 1px solid black; padding: 8px; width: 50%; vertical-align: top;">
            <b>Sibling's name, school &amp; class studying in:</b><br/>
            ${esc(data.siblingDetails, "-")}
          </td>
        </tr>
        <tr>
          <td style="border: 1px solid black; padding: 8px;">
            <b>Student Aadhar card number:</b> ${esc(data.studentAadhar, "-")}
          </td>
          <td style="border: 1px solid black; padding: 8px;">
            <b>Second Language:</b> ${esc(data.secondLanguage, "-")}
          </td>
        </tr>
      </table>

      <p style="font-weight: bold; margin: 14px 0 4px 0; font-size: 13px;">Details of Parents:-</p>
      <div style="display: flex; font-size: 11px; font-weight: bold; margin-bottom: 2px;">
        <div style="width: 50%; padding-left: 5px;">Father</div>
        <div style="width: 50%; padding-left: 5px;">Mother:</div>
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 11px; border: 1px solid black;">
        <tbody>
          ${[
            ["Name", "fatherName", "motherName"],
            ["Mobile", "fatherMobile", "motherMobile"],
            ["Residential Address", "fatherAddress", "motherAddress"],
            ["Telephone (R)/(O)", "fatherTel", "motherTel"],
            ["Email", "fatherEmail", "motherEmail"],
            ["Profession", "fatherProfession", "motherProfession"],
            ["Position", "fatherPosition", "motherPosition"],
            ["Office Address", "fatherOffice", "motherOffice"],
            ["Annual Income", "fatherAnnualIncome", "motherAnnualIncome"],
            ["Aadhar card number", "fatherAadhar", "motherAadhar"],
          ]
            .map(
              ([label, fKey, mKey]) => `
            <tr>
              <td style="border: 1px solid black; padding: 5px; width: 50%;">
                <b>${label}:</b> <span style="white-space: pre-wrap;">${esc(data[fKey], "-")}</span>
              </td>
              <td style="border: 1px solid black; padding: 5px; width: 50%;">
                <b>${label}:</b> <span style="white-space: pre-wrap;">${esc(data[mKey], "-")}</span>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>

      <p style="font-weight: bold; margin: 14px 0 4px 0; font-size: 13px;">Details of Previous Schooling:</p>
      <table style="width: 100%; border-collapse: collapse; text-align: center; font-size: 10px; border: 1px solid black;">
        <thead>
          <tr style="background-color: #f9f9f9;">
            <th style="border: 1px solid black; padding: 6px; width: 70px;">Year</th>
            <th style="border: 1px solid black; padding: 6px;">School</th>
            <th style="border: 1px solid black; padding: 6px; width: 50px;">Class</th>
            <th style="border: 1px solid black; padding: 6px; width: 50px;">Board</th>
            <th style="border: 1px solid black; padding: 6px;">Grades and marks obtained in final Exam</th>
          </tr>
        </thead>
        <tbody>
          ${
            data.history && data.history.length > 0
              ? data.history
                  .map(
                    (row) => `
            <tr style="height: 32px;">
              <td style="border: 1px solid black; padding: 4px;">
                20${esc(row.yearFrom, "__")} - 20${esc(row.yearTo, "__")}
              </td>
              <td style="border: 1px solid black; padding: 4px;">${esc(row.school, "-")}</td>
              <td style="border: 1px solid black; padding: 4px;">${esc(row.class, "-")}</td>
              <td style="border: 1px solid black; padding: 4px;">${esc(row.board, "-")}</td>
              <td style="border: 1px solid black; padding: 4px;">
                 <div style="display: flex; justify-content: space-around;">
                    <span style="margin: 0 4px;"><b>ENG:</b> ${esc(row.marksEng, "-")}</span>
                    <span style="margin: 0 4px;"><b>Hin/Kan:</b> ${esc(row.marksHindi, "-")}</span>
                    <span style="margin: 0 4px;"><b>Mat:</b> ${esc(row.marksMath, "-")}</span>
                    <span style="margin: 0 4px;"><b>Sci:</b> ${esc(row.marksScience, "-")}</span>
                 </div>
              </td>
            </tr>
          `,
                  )
                  .join("")
              : '<tr><td colspan="5" style="border: 1px solid black; padding: 8px;">-</td></tr>'
          }
        </tbody>
      </table>

      <div style="margin-top: 20px; margin-bottom: 14px; border: 1.5px solid black; font-size: 12px;">
        <div style="background-color: #ffffff; padding: 6px; text-align: center; font-weight: bold; border-bottom: 0px;">
            FOR OFFICE USE ONLY
        </div>
        <table style="width: 100%; border-collapse: collapse;">
           <tr>
             <td style="width: 70%; padding: 10px; vertical-align: top; height: 40px;">
               <b>Remarks</b>
             </td>
             <td style="width: 30%; padding: 10px; vertical-align: top; border-left: 0px solid black; text-align: right;">
               <b>Class</b>
             </td>
           </tr>
        </table>
        <table style="width: 100%; border-collapse: collapse; margin-top: 5px;">
           <tr>
             <td style="width: 60%; padding: 10px; vertical-align: bottom;">
                <div style="line-height: 1.8;">
                    <b>Place :</b><br/>
                    <b>Date :</b>
                </div>
             </td>
             <td style="width: 40%; padding: 10px; text-align: center; vertical-align: bottom;">
                <div style="border-top: 1px solid black; width: 160px; display: inline-block; padding-top: 4px;">
                    <b>Principal</b>
                </div>
             </td>
           </tr>
        </table>
      </div>

      <div style="font-size: 10px; line-height: 1.4; margin-top: 15px;">
        <div style="font-weight: bold; margin-bottom: 6px;">
            ★ Documents to be submitted along with the application during entrance examination or interaction: (attested by parents).
        </div>
        <ol style="margin-bottom: 12px; padding-left: 20px;">
            <li>Students Birth Certificate.</li>
            <li>Copies of Aadhar card (Student and parents).</li>
            <li>2 passport-size photographs of the student and the parents.</li>
            <li>Copies of Marks card of the last 3 years (only for classes 2-11).</li>
            <li>Class 1 applicant should submit study certificate from previous school.</li>
            <li>Caste Certificate (if applicable).</li>
            <li>Transfer Certificate to be submitted on / before commencement of academic session.</li>
        </ol>

        <div style="font-weight: bold; margin-bottom: 12px;">
            <p style="margin-bottom: 6px;">★Registration for admission does not ensure an admission. Admission is granted on merit only. Entrance test for classes I to XI is conducted before granting admission.</p>
            <p style="margin-bottom: 6px;">★An annual fee increase of 5 to 10 percent is effective to offset the increasing expenditure by way of salary, maintenance and material expenditure. National Public School is a private self-financing institution.</p>
            <p style="margin-bottom: 6px;">★If Intimation is not received, it should be presumed that there is no vacancy during the year and no separate intimation is sent to the candidates not selected.</p>
        </div>

        <div style="margin-bottom: 25px; text-align: justify;">
            <span style="font-weight: bold; margin-right: 4px;">I</span>
            <span style="border-bottom: 1px solid black; font-weight: bold; text-transform: uppercase; padding: 0 8px;">${esc(data.declarationName, "__________________")}</span>
            <span style="font-weight: bold; margin-left: 4px;">hereby declare that the above filled information is correct to best of my knowledge. I also have read the rules and regulations of National Public School, Singanayakanahalli and I fully agree to abide by them as long as my child is a student there.</span>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-weight: bold; margin-top: 35px;">
            <tr>
                <td style="width: 33%; vertical-align: bottom;">
                    Date <span style="border-bottom: 1px solid black; display: inline-block; width: 90px; margin-left: 4px;">${esc(data.declarationDate)}</span>
                </td>
                <td style="width: 33%; text-align: center; vertical-align: bottom;">
                    <div style="border-bottom: 0px solid black; width: 80%; margin: 0 auto 4px auto;"></div>
                    Signature of Father
                </td>
                <td style="width: 33%; text-align: center; vertical-align: bottom;">
                    <div style="border-bottom: 0px solid black; width: 80%; margin: 0 auto 4px auto;"></div>
                    Signature of Mother
                </td>
            </tr>
        </table>
        <div style="margin-top: 20px; text-align: left; font-size: 11px; font-weight: bold; color: #000000; font-family: sans-serif;">
            <span style="color: #dc2626;">*</span> The document will be sent to your registered email address. Please print it and bring a copy to school.
        </div>
      </div>
    </div>
  `;
}
