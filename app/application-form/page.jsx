"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function ApplicationFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [authData, setAuthData] = useState({ recordId: "", paymentId: "" });
  const [verificationStatus, setVerificationStatus] = useState("checking"); // "checking" | "verified" | "error" | "missing"
  const [verificationError, setVerificationError] = useState("");
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);

  // Initial State mapping to PDF fields
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    dobWords: "",
    classApplying: "",
    year: "2027-28",
    placeOfBirth: "",
    nationality: "",
    religion: "",
    category: "",
    motherTongue: "",
    gender: "", // Values will be "M" or "F"
    disability: "",
    learningDisability: "",
    studentAadhar: "",
    siblingDetails: "",
    secondLanguage: "",
    // Parent Details
    fatherName: "",
    fatherMobile: "",
    fatherAddress: "",
    fatherTel: "",
    fatherEmail: "",
    fatherProfession: "",
    fatherPosition: "",
    fatherOffice: "",
    fatherAnnualIncome: "",
    fatherAadhar: "",
    motherName: "",
    motherMobile: "",
    motherAddress: "",
    motherTel: "",
    motherEmail: "",
    motherProfession: "",
    motherPosition: "",
    motherOffice: "",
    motherAnnualIncome: "",
    motherAadhar: "",
    // Previous Schooling Table
    history: [
      {
        yearFrom: "",
        yearTo: "",
        school: "",
        class: "",
        board: "",
        marksEng: "",
        marksHindi: "",
        marksMath: "",
        marksScience: "",
      },
      {
        yearFrom: "",
        yearTo: "",
        school: "",
        class: "",
        board: "",
        marksEng: "",
        marksHindi: "",
        marksMath: "",
        marksScience: "",
      },
      {
        yearFrom: "",
        yearTo: "",
        school: "",
        class: "",
        board: "",
        marksEng: "",
        marksHindi: "",
        marksMath: "",
        marksScience: "",
      },
    ],
    // Declaration fields
    declarationName: "",
    declarationDate: "",
  });

  // Verify registration & payment against backend Airtable record and load saved progress
  useEffect(() => {
    let recId = searchParams.get("recordId") || searchParams.get("regId") || "";
    let payId = searchParams.get("paymentId") || searchParams.get("payId") || "";

    if ((!recId || !payId) && typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem("nps_application_auth");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (!recId && parsed.recordId) recId = parsed.recordId;
          if (!payId && parsed.paymentId) payId = parsed.paymentId;
        }
      } catch (e) {}
    }

    if (!recId || !payId) {
      setVerificationStatus("missing");
      setVerificationError("Registration ID and Payment ID were not provided.");
      return;
    }

    setAuthData({ recordId: recId, paymentId: payId });

    // Verify registration and payment with server
    async function verifyAndLoad() {
      try {
        const verifyRes = await fetch(
          `/api/application-form/verify?recordId=${encodeURIComponent(recId)}&paymentId=${encodeURIComponent(payId)}`,
          { cache: "no-store" }
        );

        const verifyData = await verifyRes.json().catch(() => ({}));

        if (!verifyRes.ok || !verifyData.valid) {
          setVerificationStatus("error");
          setVerificationError(
            verifyData.error || "Unable to verify registration payment. Please check your payment details or contact admissions."
          );
          return;
        }

        // Verified successfully!
        setVerificationStatus("verified");
        if (verifyData.alreadySubmitted) {
          setAlreadySubmitted(true);
        }

        // Base verified fields from Airtable
        const verifiedFields = {
          fullName: verifyData.studentName || "",
          dob: verifyData.studentDob && verifyData.studentDob !== "N/A" ? verifyData.studentDob : "",
          classApplying: verifyData.grade || "",
          fatherName: verifyData.parentName || "",
          fatherMobile: verifyData.phone || "",
          fatherEmail: verifyData.email || "",
          declarationName: verifyData.parentName || "",
        };

        // Check for saved form progress in localStorage
        let savedDraft = null;
        if (typeof window !== "undefined") {
          try {
            const rawDraft =
              localStorage.getItem(`nps_application_draft_${recId}`) ||
              localStorage.getItem("nps_application_draft");
            if (rawDraft) {
              savedDraft = JSON.parse(rawDraft);
            }
          } catch (e) {}
        }

        // Merge: Verified fields base, overlaid with user's saved draft progress
        setFormData((prev) => {
          const merged = { ...prev, ...verifiedFields };
          if (savedDraft && typeof savedDraft === "object") {
            Object.keys(savedDraft).forEach((key) => {
              if (savedDraft[key] !== undefined && savedDraft[key] !== "") {
                merged[key] = savedDraft[key];
              }
            });
          }
          return merged;
        });
      } catch (err) {
        console.error("Verification error:", err);
        setVerificationStatus("error");
        setVerificationError("Network error while verifying registration. Please try again.");
      }
    }

    verifyAndLoad();
  }, [searchParams]);

  // Save form progress to localStorage on change
  const saveProgress = (updatedData) => {
    if (typeof window !== "undefined" && authData.recordId) {
      try {
        localStorage.setItem(
          `nps_application_draft_${authData.recordId}`,
          JSON.stringify(updatedData)
        );
      } catch (e) {}
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      saveProgress(updated);
      return updated;
    });
  };

  const handleHistoryChange = (index, field, value) => {
    const newHistory = [...formData.history];
    newHistory[index][field] = value;
    setFormData((prev) => {
      const updated = { ...prev, history: newHistory };
      saveProgress(updated);
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (verificationStatus !== "verified") {
      alert("Application cannot be submitted: Registration fee payment is not verified.");
      return;
    }

    // Validation
    if (!formData.fatherEmail && !formData.motherEmail) {
      alert(
        "Please provide at least one email address (Father's or Mother's) to receive the acknowledgement."
      );
      return;
    }

    if (!authData.recordId || !authData.paymentId) {
      alert(
        "Payment verification required. Please complete your admission registration fee payment before submitting this form."
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/submit-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recordId: authData.recordId,
          paymentId: authData.paymentId,
        }),
      });

      const resData = await res.json().catch(() => ({}));

      if (res.ok) {
        alert("Application submitted successfully! Check your email.");
        if (typeof window !== "undefined") {
          try {
            sessionStorage.removeItem("nps_application_auth");
            localStorage.removeItem(`nps_application_draft_${authData.recordId}`);
            localStorage.removeItem("nps_application_draft");
          } catch (e) {}
        }
        router.push("/");
      } else {
        alert(resData.error || "Failed to submit application. Valid paid registration is required.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("An error occurred during submission.");
    } finally {
      setLoading(false);
    }
  };

  // State: Checking verification
  if (verificationStatus === "checking") {
    return (
      <div className="min-h-screen bg-gray-200 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-xl max-w-md w-full text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Verifying Registration & Payment</h2>
          <p className="text-gray-600 text-sm">Please wait while we verify your application fee payment and retrieve registration details...</p>
        </div>
      </div>
    );
  }

  // State: Missing registration credentials or payment error
  if (verificationStatus === "missing" || verificationStatus === "error") {
    return (
      <div className="min-h-screen bg-gray-200 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-2xl max-w-lg w-full text-center border-t-4 border-red-600">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600 text-2xl font-bold">
            !
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            {verificationStatus === "missing" ? "Payment Verification Required" : "Registration Not Verified"}
          </h2>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            {verificationError ||
              "Access to the detailed application form requires a completed admission registration fee payment (₹500). Please initiate registration and complete your payment."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/admission/register"
              className="bg-blue-900 text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-blue-800 transition-colors shadow"
            >
              Start Admission Registration &rarr;
            </a>
            <a
              href="/"
              className="bg-gray-200 text-gray-800 font-semibold py-2.5 px-6 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Return to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-200 py-4 md:py-10 px-2 md:px-4 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[850px] md:w-[850px] bg-white p-4 md:p-[30px] shadow-2xl text-black font-serif leading-tight border border-gray-400"
      >
        {/* Verification & Status Banners */}
        {alreadySubmitted ? (
          <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded text-blue-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-bold text-base mb-1">✓ Application Already Submitted &amp; Confirmed</p>
              <p>Your detailed admission application for this registration has already been received and confirmed. You do not need to resubmit.</p>
            </div>
            <button
              type="button"
              onClick={() =>
                window.open(
                  `/registration-print?data=${encodeURIComponent(JSON.stringify(formData))}`,
                  "_blank"
                )
              }
              className="shrink-0 bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg text-xs hover:bg-blue-800 cursor-pointer"
            >
              Print Application Copy
            </button>
          </div>
        ) : (
          <div className="mb-6 p-3 bg-emerald-50 border border-emerald-300 rounded flex items-center justify-between text-xs text-emerald-900">
            <div>
              <strong>✓ Verified Paid Registration:</strong> Payment Reference: <code>{authData.paymentId}</code> (Record ID: <code>{authData.recordId}</code>)
            </div>
            <div className="text-[11px] text-emerald-700 font-sans hidden sm:block">
              Progress Auto-Saved Locally
            </div>
          </div>
        )}
        {/* --- HEADER SECTION --- */}
        <div className="relative mb-6 md:mb-8 flex flex-col md:block">
          {/* Photo Box */}
          <div className="order-4 md:order-none relative md:absolute md:right-0 md:top-0 w-24 flex flex-col items-center mx-auto mb-4 md:mb-0">
            <div className="w-24 h-28 border border-black flex items-center justify-center text-[10px] bg-gray-50 md:bg-transparent">
              Photo
            </div>
            <p className="text-[8px] text-gray-700 text-center mt-1 leading-tight">
              Please paste the student&apos;s photograph in the space provided when submitting the printed form at the school.
            </p>
          </div>

          <div className="order-2 md:order-none flex flex-col md:flex-row justify-center items-center gap-4 md:pr-24">
            <img
              src="/assets/logo/logo.png"
              alt="NPS Logo"
              className="w-16 h-16 object-contain"
            />
            <div className="text-center">
              <h1 className="text-xl md:text-2xl font-bold uppercase m-0 text-black">
                National Public School
              </h1>
              <h2 className="text-[12px] md:text-[14px] font-bold uppercase m-0 text-black">
                SINGANAYAKANAHALLI
              </h2>
            </div>
          </div>
          <div className="order-3 md:order-none text-center mt-2 md:mt-1 md:pr-24">
            <p className="text-[10px] md:text-[11px] m-0 px-4 md:px-0">
              #95/1, RTO office road, Singanayakanahalli, Yelahanka, Bangalore
              -560064
            </p>
            <h3 className="mt-4 text-[14px] md:text-[16px] font-bold underline underline-offset-3 uppercase">
              Application for Registration only
            </h3>
            <p className="text-[11px] mt-1">CBSE Affiliation Number - 831003</p>
          </div>
        </div>

        {/* --- TOP TABLE: STUDENT INFO --- */}
        <table className="w-full border-collapse border border-black text-[12px] block md:table">
          <tbody className="block md:table-row-group">
            <tr className="flex flex-col md:table-row">
              <td className="border border-black p-2 w-full md:w-[40%] align-top block md:table-cell">
                <div className="font-bold mb-1">
                  Full Name of the Pupil (in block letters)
                </div>
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="outline-none border-b border-black w-full uppercase"
                />
              </td>
              <td className="border border-black p-2 w-full md:w-[40%] block md:table-cell">
                <div className="border-b border-gray-200 pb-2 mb-2">
                  <span className="font-bold">Date of Birth In figures</span>
                  <input
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                    className="outline-none border-b border-black w-[40%] ml-1"
                  />
                </div>
                <div>
                  <span className="font-bold">In words</span>
                  <input
                    name="dobWords"
                    value={formData.dobWords}
                    onChange={handleChange}
                    className="outline-none border-b border-black w-[70%] ml-1 italic"
                  />
                </div>
              </td>
              <td className="border border-black p-2 w-full md:w-[20%] text-[11px] block md:table-cell">
                <div className="border-b border-gray-200 pb-2 mb-2">
                  <span className="font-bold">Class:</span>
                  <input
                    name="classApplying"
                    value={formData.classApplying}
                    onChange={handleChange}
                    required
                    className="w-12 border-b border-black outline-none ml-1"
                  />
                </div>
                <div>
                  <span className="font-bold">Year:</span>
                  <input
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className="w-12 border-b border-black outline-none ml-1"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* --- PLACE OF BIRTH BAR --- */}
        <div className="w-full border-x border-b border-black text-center font-bold text-[11px]">
          {/* Header Row */}
          <div className="hidden md:flex bg-gray-50 h-8">
            <div className="border-r border-black w-1/6 flex items-center justify-center">
              Place of Birth
            </div>
            <div className="border-r border-black w-1/6 flex items-center justify-center">
              Nationality
            </div>
            <div className="border-r border-black w-1/6 flex items-center justify-center">
              Religion
            </div>
            <div className="border-r border-black w-1/6 flex items-center justify-center">
              Category
            </div>
            <div className="border-r border-black w-1/6 flex items-center justify-center">
              Mother Tongue
            </div>
            <div className="w-1/6 flex items-center justify-center">
              Gender (M/F)
            </div>
          </div>

          {/* Input Row */}
          <div className="grid grid-cols-2 md:flex h-auto md:h-10 border-t md:border-t-0 border-black md:border-none">
            {[
              { key: "placeOfBirth", label: "Place of Birth" },
              { key: "nationality", label: "Nationality" },
              { key: "religion", label: "Religion" },
              { key: "category", label: "Category" },
              { key: "motherTongue", label: "Mother Tongue" },
              { key: "gender", label: "Gender" },
            ].map((field, idx) => (
              <div
                key={field.key}
                className={`border-b border-r md:border-b-0 border-black md:w-1/6 p-2 md:p-0 flex flex-col justify-center ${idx % 2 !== 0 ? "border-r-0 md:border-r" : ""} ${idx >= 4 ? "border-b-0" : ""} md:border-r`}
              >
                <span className="md:hidden text-[9px] text-gray-500 mb-1">
                  {field.label}
                </span>

                {/* CHECKBOX LOGIC FOR GENDER */}
                {field.key === "gender" ? (
                  <div className="flex justify-center items-center gap-3 h-full">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-3 h-3 cursor-pointer"
                        checked={formData.gender === "M"}
                        onChange={() =>
                          setFormData((prev) => ({ ...prev, gender: "M" }))
                        }
                      />
                      <span className="font-bold text-[10px]">M</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-3 h-3 cursor-pointer"
                        checked={formData.gender === "F"}
                        onChange={() =>
                          setFormData((prev) => ({ ...prev, gender: "F" }))
                        }
                      />
                      <span className="font-bold text-[10px]">F</span>
                    </label>
                  </div>
                ) : (
                  <input
                    name={field.key}
                    value={formData[field.key]}
                    onChange={handleChange}
                    className="w-full text-center outline-none h-full bg-transparent"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="h-4"></div>

        {/* --- DISABILITY & SIBLING DETAILS --- */}
        <table className="w-full border-collapse border border-black text-[11px] block md:table">
          <tbody className="block md:table-row-group">
            <tr className="flex flex-col md:table-row">
              <td className="border border-black p-2 w-full md:w-1/2 block md:table-cell">
                <div className="mb-2">
                  <b>Does your child have any disability (Yes / No)</b>
                  <br />
                  <input
                    name="disability"
                    value={formData.disability}
                    onChange={handleChange}
                    className="w-full outline-none border-b border-dotted"
                  />
                </div>
                <div>
                  <b>Any evidence of learning disability (Yes / No)</b>
                  <br />
                  <input
                    name="learningDisability"
                    value={formData.learningDisability}
                    onChange={handleChange}
                    className="w-full outline-none"
                  />
                </div>
              </td>
              <td className="border border-black p-2 w-full md:w-1/2 align-top block md:table-cell">
                <b>Sibling's name, school & class studying in</b>
                <br />
                <textarea
                  name="siblingDetails"
                  value={formData.siblingDetails}
                  onChange={handleChange}
                  rows="3"
                  className="w-full outline-none resize-none"
                />
              </td>
            </tr>
            <tr className="flex flex-col md:table-row">
              <td className="border border-black p-2 block md:table-cell">
                <b>Student Aadhar card number:</b>
                <input
                  name="studentAadhar"
                  value={formData.studentAadhar}
                  onChange={handleChange}
                  className="outline-none border-b border-black w-2/3 ml-1"
                />
              </td>
              <td className="border border-black p-2 block md:table-cell">
                <b>Second Language:</b>
                <input
                  name="secondLanguage"
                  value={formData.secondLanguage}
                  onChange={handleChange}
                  className="outline-none border-b border-black w-2/3 ml-1"
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-6 mb-1 text-[12px] font-bold">
          Details of Parents:-
        </div>
        <div className="flex text-[11px] font-bold max-md:hidden">
          <div className="w-1/2 pl-1">Father</div>
          <div className="w-1/2 pl-1">Mother:</div>
        </div>

        {/* --- PARENT DETAILS TABLE --- */}
        <table className="w-full border-collapse border border-black text-[11px] block md:table">
          <tbody className="block md:table-row-group">
            {[
              { label: "Name", key: "Name" },
              { label: "Mobile", key: "Mobile" },
              { label: "Residential Address", key: "Address" },
              { label: "Telephone (R)/(O)", key: "Tel" },
              { label: "Email", key: "Email" },
              { label: "Profession", key: "Profession" },
              { label: "Position", key: "Position" },
              { label: "Office Address", key: "Office" }, // CHANGED: Now will use textarea logic below
              { label: "Annual Income", key: "AnnualIncome" },
              { label: "Aadhar card number", key: "Aadhar" },
            ].map(({ label, key }) => (
              <tr key={label} className="flex flex-col md:table-row">
                <td className="border border-black p-1 w-full md:w-1/2 block md:table-cell align-top">
                  <div className="flex items-start">
                    <label className="font-bold pr-1 shrink-0 md:hidden mt-1">
                      Father's {label}:
                    </label>
                    <label className="font-bold pr-1 shrink-0 hidden md:block mt-1">
                      {label}:
                    </label>
                    {/* CHANGED: Logic to render textarea for Address AND Office Address */}
                    {key === "Address" || key === "Office" ? (
                      <textarea
                        name={`father${key}`}
                        value={formData[`father${key}`]}
                        onChange={handleChange}
                        rows={3}
                        className="flex-1 outline-none bg-transparent border-b border-gray-300 md:border-none resize-none align-top"
                      />
                    ) : (
                      <input
                        name={`father${key}`}
                        value={formData[`father${key}`]}
                        onChange={handleChange}
                        className="flex-1 outline-none bg-transparent border-b border-gray-300 md:border-none h-6 mt-0.5"
                      />
                    )}
                  </div>
                </td>
                <td className="border border-black p-1 w-full md:w-1/2 block md:table-cell align-top">
                  <div className="flex items-start">
                    <label className="font-bold pr-1 shrink-0 md:hidden mt-1">
                      Mother's {label}:
                    </label>
                    <label className="font-bold pr-1 shrink-0 hidden md:block mt-1">
                      {label}:
                    </label>
                    {/* CHANGED: Logic to render textarea for Address AND Office Address */}
                    {key === "Address" || key === "Office" ? (
                      <textarea
                        name={`mother${key}`}
                        value={formData[`mother${key}`]}
                        onChange={handleChange}
                        rows={3}
                        className="flex-1 outline-none bg-transparent resize-none align-top"
                      />
                    ) : (
                      <input
                        name={`mother${key}`}
                        value={formData[`mother${key}`]}
                        onChange={handleChange}
                        className="flex-1 outline-none bg-transparent h-6 mt-0.5"
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* --- PREVIOUS SCHOOLING TABLE --- */}
        <div className="mt-4 font-bold text-[12px]">
          Details of Previous Schooling:
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse border border-black mt-1 text-[10px]">
            <thead>
              <tr className="h-8 bg-gray-50 text-[11px] font-bold text-center">
                <th className="border border-black p-1 w-24">Year</th>
                <th className="border border-black p-1">School</th>
                <th className="border border-black p-1 w-16">Class</th>
                <th className="border border-black p-1 w-16">Board</th>
                <th className="border border-black p-1">
                  Grades and marks obtained in final Exam
                </th>
              </tr>
            </thead>
            <tbody>
              {formData.history.map((row, i) => (
                <tr key={i} className="h-10">
                  <td className="border border-black px-1 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span>20</span>
                      <input
                        value={row.yearFrom}
                        onChange={(e) =>
                          handleHistoryChange(i, "yearFrom", e.target.value)
                        }
                        className="w-5 text-center outline-none border-b border-black bg-transparent"
                        maxLength={2}
                      />
                      <span>-</span>
                      <span>20</span>
                      <input
                        value={row.yearTo}
                        onChange={(e) =>
                          handleHistoryChange(i, "yearTo", e.target.value)
                        }
                        className="w-5 text-center outline-none border-b border-black bg-transparent"
                        maxLength={2}
                      />
                    </div>
                  </td>
                  <td className="border border-black">
                    <input
                      value={row.school}
                      onChange={(e) =>
                        handleHistoryChange(i, "school", e.target.value)
                      }
                      className="w-full text-center outline-none bg-transparent h-full px-1"
                    />
                  </td>
                  <td className="border border-black">
                    <input
                      value={row.class}
                      onChange={(e) =>
                        handleHistoryChange(i, "class", e.target.value)
                      }
                      className="w-full text-center outline-none bg-transparent h-full px-1"
                    />
                  </td>
                  <td className="border border-black">
                    <input
                      value={row.board}
                      onChange={(e) =>
                        handleHistoryChange(i, "board", e.target.value)
                      }
                      className="w-full text-center outline-none bg-transparent h-full px-1"
                    />
                  </td>
                  <td className="border border-black px-2">
                    <div className="flex justify-between items-center h-full w-full gap-2">
                      <div className="flex items-center gap-1">
                        <span className="font-bold">ENG</span>
                        <input
                          value={row.marksEng}
                          onChange={(e) =>
                            handleHistoryChange(i, "marksEng", e.target.value)
                          }
                          className="w-8 border-b border-black outline-none text-center bg-transparent"
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-bold">Hindi/Kannada</span>
                        <input
                          value={row.marksHindi}
                          onChange={(e) =>
                            handleHistoryChange(i, "marksHindi", e.target.value)
                          }
                          className="w-8 border-b border-black outline-none text-center bg-transparent"
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-bold">Math</span>
                        <input
                          value={row.marksMath}
                          onChange={(e) =>
                            handleHistoryChange(i, "marksMath", e.target.value)
                          }
                          className="w-8 border-b border-black outline-none text-center bg-transparent"
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-bold">Science</span>
                        <input
                          value={row.marksScience}
                          onChange={(e) =>
                            handleHistoryChange(
                              i,
                              "marksScience",
                              e.target.value,
                            )
                          }
                          className="w-8 border-b border-black outline-none text-center bg-transparent"
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- OFFICE USE SECTION --- */}
        <div className="mt-8 mb-6 border border-black p-4 text-[12px] bg-white">
          <div className="text-center font-bold uppercase mb-6">
            FOR OFFICE USE ONLY
          </div>
          <div className="flex justify-between h-12 mb-8">
            <div className="w-1/2">
              <b>Remarks</b>
            </div>
            <div className="w-32 text-right mr-10">
              <b>Class</b>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mt-10 gap-8 md:gap-0">
            <div className="space-y-4 text-[11px] w-full md:w-auto">
              <div>
                <b>Place :</b>
              </div>
              <div>
                <b>Date :</b>
              </div>
            </div>
            <div className="font-bold border-t border-black px-12 pt-1 text-center w-full md:w-auto">
              Principal
            </div>
          </div>
        </div>

        {/* --- DOCUMENTS, RULES, DECLARATION, SIGNATURES --- */}
        <div className="mt-6 text-[11px] md:text-[12px] leading-relaxed">
          <div className="font-bold mb-2">
            ★ Documents to be submitted along with the application during
            entrance examination or interaction: (attested by parents).
          </div>
          <ol className="list-decimal pl-5 space-y-1 mb-5">
            <li>Students Birth Certificate.</li>
            <li>Copies of Aadhar card (Student and parents).</li>
            <li>2 passport-size photographs of the student and the parents.</li>
            <li>
              Copies of Marks card of the last 3 years (only for classes 2-11).
            </li>
            <li>
              Class 1 applicant should submit study certificate from previous
              school.
            </li>
            <li>Caste Certificate (if applicable).</li>
            <li>
              Transfer Certificate to be submitted on / before commencement of
              academic session.
            </li>
          </ol>

          <div className="space-y-4 font-bold mb-6">
            <p>
              ★Registration for admission does not ensure an admission.
              Admission is granted on merit only. Entrance test for classes I to
              XI is conducted before granting admission.
            </p>
            <p>
              ★An annual fee increase of 5 to 10 percent is effective to offset
              the increasing expenditure by way of salary, maintenance and
              material expenditure. National Public School is a private
              self-financing institution.
            </p>
            <p>
              ★If Intimation is not received, it should be presumed that there
              is no vacancy during the year and no separate intimation is sent
              to the candidates not selected.
            </p>
          </div>

          <div className="mb-10 text-justify">
            <span className="font-bold mr-1">I</span>
            <input
              type="text"
              name="declarationName"
              value={formData.declarationName}
              onChange={handleChange}
              className="border-b border-black w-48 outline-none px-2 uppercase font-bold bg-transparent"
              placeholder=""
            />
            <span className="ml-1 font-bold">
              hereby declare that the above filled information is correct to
              best of my knowledge. I also have read the rules and regulations
              of National Public School, Singanayakanahalli and I fully agree to
              abide by them as long as my child is a student there.
            </span>
          </div>

          {/* Parent Signatures & Date */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 md:gap-0 font-bold mt-12 mb-8">
            <div className="flex items-end w-full md:w-auto">
              <span className="pb-1">Date</span>
              <input
                type="text"
                name="declarationDate"
                value={formData.declarationDate}
                onChange={handleChange}
                className="w-32 border-b border-black ml-2 outline-none bg-transparent"
                placeholder=""
              />
            </div>
            <div className="flex flex-col items-center w-full md:w-auto">
              <div className="w-48 border-b border-black mb-1"></div>
              <div>Signature of Father</div>
            </div>
            <div className="flex flex-col items-center w-full md:w-auto">
              <div className="w-48 border-b border-black mb-1"></div>
              <div>Signature of Mother</div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-left text-xs md:text-sm font-sans font-semibold text-black mb-3">
            <span className="text-red-600">*</span> The document will be sent to your registered email address. Please print it and bring a copy to school.
          </p>
          <div className="flex justify-center no-print">
            <button
              type="submit"
              disabled={loading || alreadySubmitted}
              className="w-full md:w-auto bg-blue-900 text-white font-bold py-3 px-10 rounded shadow hover:bg-blue-800 disabled:opacity-50 transition-all cursor-pointer"
            >
              {alreadySubmitted
                ? "Application Already Submitted"
                : loading
                ? "Submitting Application..."
                : "Submit Registration Form"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function ApplicationForm() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-200 flex items-center justify-center font-serif text-lg">
          Loading application form...
        </div>
      }
    >
      <ApplicationFormContent />
    </Suspense>
  );
}
