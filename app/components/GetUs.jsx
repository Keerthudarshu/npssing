"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import PaymentPromptModal from "./PaymentPromptModal";
import { validateChildDob, getDobInputBounds } from "../lib/dobValidation";
import { validateName, hasInvalidNameChars } from "../lib/nameValidation";
import PhoneOtpInput from "./common/PhoneOtpInput";

const GRADES = [
  "Montessori",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 11",
  "Science",
  "Commerce"

];

const ContactSection = () => {
  const router = useRouter();
  const { min: dobMin, max: dobMax } = getDobInputBounds();

  // State for form data
  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    childDob: "",
    email: "",
    phoneNumber: "",
    grade: "",
    message: "",
  });

  // State for validation errors
  const [errors, setErrors] = useState({});
  const [isMobileVerified, setIsMobileVerified] = useState(false);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Synchronous double-click guard & submission idempotency key
  const isSubmittingRef = useRef(false);
  const submissionKeyRef = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
  );

  // State for Modal
  const [showPayModal, setShowPayModal] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Handle Input Change & Clear Errors
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    // Real-time validation for name fields while typing or pasting
    if (name === "parentName" || name === "childName") {
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Child's Name";
      if (hasInvalidNameChars(value)) {
        setErrors((prev) => ({
          ...prev,
          [name]: `${fieldLabel} can only contain letters, spaces, hyphens, and apostrophes.`,
        }));
        return;
      }
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (errorMsg) setErrorMsg("");
    if (successMsg) setSuccessMsg("");
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === "parentName" || name === "childName") {
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Child's Name";
      if (value.trim()) {
        const check = validateName(value, fieldLabel);
        if (!check.isValid) {
          setErrors((prev) => ({ ...prev, [name]: check.error }));
        }
      }
    }
  };

  const handlePaste = (e) => {
    const { name } = e.target;
    if (name === "parentName" || name === "childName") {
      const pasted = e.clipboardData?.getData("text") || "";
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Child's Name";
      if (hasInvalidNameChars(pasted)) {
        setErrors((prev) => ({
          ...prev,
          [name]: `${fieldLabel} can only contain letters, spaces, hyphens, and apostrophes.`,
        }));
      }
    }
  };

  // Phone Input Change Handler
  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, phoneNumber: val }));

    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Prevent rapid double-clicks synchronously
    if (isSubmittingRef.current || loading) return;
    isSubmittingRef.current = true;
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");
    setErrors({});

    const newErrors = {};

    // 1. Validate Parent Name
    const parentNameCheck = validateName(formData.parentName, "Parent's Name");
    if (!parentNameCheck.isValid) {
      newErrors.parentName = parentNameCheck.error;
    }

    // 2. Validate Child Name
    const childNameCheck = validateName(formData.childName, "Child's Name");
    if (!childNameCheck.isValid) {
      newErrors.childName = childNameCheck.error;
    }

    // 3. Validate Child's Date of Birth
    const dobCheck = validateChildDob(formData.childDob, "Child's Date of Birth");
    if (!dobCheck.isValid) {
      newErrors.childDob = dobCheck.error;
    }

    // 4. Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    // 5. Validate Phone & OTP
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone Number is required.";
    } else if (!phoneRegex.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid 10-digit phone number.";
    } else if (!isMobileVerified) {
      newErrors.phoneNumber =
        "Please verify your mobile number with WhatsApp OTP before submitting.";
    }

    // 6. Validate Grade
    if (!formData.grade) {
      newErrors.grade = "Please select Grade seeking admission.";
    }

    // Stop if any errors exist
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      isSubmittingRef.current = false;
      return;
    }

    // --- PROCEED IF VALID ---
    try {
      const payload = {
        parentName: formData.parentName,
        childName: formData.childName,
        childDob: formData.childDob,
        dob: formData.childDob,
        fullName: `${formData.parentName} (Child: ${formData.childName}, DOB: ${formData.childDob})`,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        mobile: formData.phoneNumber,
        mobileVerified: true,
        grade: formData.grade,
        message: formData.message,
        source: "Contact Us Form (GetUs)",
        idempotencyKey: submissionKeyRef.current,
      };

      const res = await fetch("/api/contactEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        // 1. Fire GTM Event
        if (typeof window !== "undefined" && window.dataLayer) {
          window.dataLayer.push({
            event: "form_submit",
            inputs: payload,
            formType: "Contact Us",
          });
        }

        // 2. Prepare data for Modal
        const modalData = {
          name: formData.parentName,
          childName: formData.childName,
          childDob: formData.childDob,
          phone: formData.phoneNumber,
          mobile: formData.phoneNumber,
          email: formData.email,
          grade: formData.grade,
          message: formData.message,
        };

        // 3. Open Modal
        setSubmittedData(modalData);
        setShowPayModal(true);
        setSuccessMsg("Thank you! Your enquiry has been submitted successfully.");

        // 4. Reset Form and regenerate submission key for fresh submission
        setFormData({
          parentName: "",
          childName: "",
          childDob: "",
          email: "",
          phoneNumber: "",
          grade: "",
          message: "",
        });
        setIsMobileVerified(false);
        submissionKeyRef.current =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      } else {
        const errData = await res.json().catch(() => null);
        setErrorMsg(errData?.error || "Failed to submit enquiry. Please check your details and try again.");
      }
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  const handleModalClose = () => {
    setShowPayModal(false);
  };

  return (
    <section
      id="getus"
      className="w-full min-h-[600px] bg-themeBg bg-cover bg-center py-16 px-4 flex justify-center items-center font-sans relative"
    >
      {/* --- Background Pattern --- */}
      <div
        className="absolute inset-0 z-0 opacity-80"
        style={{
          backgroundImage: "url('/assets/testibg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "400px",
          backgroundPosition: "top left",
        }}
      />
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 relative z-10">
        {/* Left Side - Text */}
        <div className="lg:w-1/2 text-left space-y-4 lg:mt-30 ">
          <h2 className="text-4xl lg:text-4xl font-bold text-[#0D1D85]">
            Get Your Questions Answered
          </h2>
          <p className="text-lg text-gray-700 max-w-md">
            Fill out and submit the form and an advisor will reach out to you.
          </p>
        </div>

        {/* Right Side - Form */}
        <div className="lg:w-[450px] w-full bg-[#FFC233] p-8 rounded-[30px] shadow-lg">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 text-themBlue"
            noValidate // Disable default browser validation
          >
            {/* PARENT NAME */}
            <div>
              <label className="block text-[#0D1D85] font-semibold mb-1 text-sm md:text-base">
                Parent’s Name: <span className="text-red-700">*</span>
              </label>
              <input
                type="text"
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                onBlur={handleBlur}
                onPaste={handlePaste}
                placeholder="Enter parent's name"
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 ${errors.parentName
                    ? "border-2 border-red-500 ring-red-500"
                    : "border-none focus:ring-[#0D1D85]/20"
                  }`}
              />
              {errors.parentName && (
                <span className="text-red-700 text-xs font-bold mt-1 block">
                  {errors.parentName}
                </span>
              )}
            </div>

            {/* CHILD NAME */}
            <div>
              <label className="block text-[#0D1D85] font-semibold mb-1 text-sm md:text-base">
                Child Name: <span className="text-red-700">*</span>
              </label>
              <input
                type="text"
                name="childName"
                value={formData.childName}
                onChange={handleChange}
                onBlur={handleBlur}
                onPaste={handlePaste}
                placeholder="Enter child's name"
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 ${errors.childName
                    ? "border-2 border-red-500 ring-red-500"
                    : "border-none focus:ring-[#0D1D85]/20"
                  }`}
              />
              {errors.childName && (
                <span className="text-red-700 text-xs font-bold mt-1 block">
                  {errors.childName}
                </span>
              )}
            </div>

            {/* CHILD'S DATE OF BIRTH */}
            <div>
              <label className="block text-[#0D1D85] font-semibold mb-1 text-sm md:text-base">
                Child’s Date of Birth: <span className="text-red-700">*</span>
              </label>
              <input
                type="date"
                name="childDob"
                value={formData.childDob}
                onChange={handleChange}
                min={dobMin}
                max={dobMax}
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 cursor-pointer ${errors.childDob
                    ? "border-2 border-red-500 ring-red-500"
                    : "border-none focus:ring-[#0D1D85]/20"
                  }`}
              />
              {errors.childDob && (
                <span className="text-red-700 text-xs font-bold mt-1 block">
                  {errors.childDob}
                </span>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-[#0D1D85] font-semibold mb-1 text-sm md:text-base">
                Email: <span className="text-red-700">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 ${errors.email
                    ? "border-2 border-red-500 ring-red-500"
                    : "border-none focus:ring-[#0D1D85]/20"
                  }`}
              />
              {errors.email && (
                <span className="text-red-700 text-xs font-bold mt-1 block">
                  {errors.email}
                </span>
              )}
            </div>

            {/* PHONE NUMBER & WHATSAPP OTP */}
            <PhoneOtpInput
              id="getus-phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              isVerified={isMobileVerified}
              setIsVerified={setIsMobileVerified}
              error={errors.phoneNumber}
              onResetError={() => {
                if (errors.phoneNumber) {
                  setErrors((prev) => ({ ...prev, phoneNumber: "" }));
                }
              }}
            />

            {/* GRADE SELECTION */}
            <div>
              <label className="block text-[#0D1D85] font-semibold mb-1 text-sm md:text-base">
                Grade Seeking Admission: <span className="text-red-700">*</span>
              </label>
              <div className="relative">
                <select
                  name="grade"
                  required
                  value={formData.grade}
                  onChange={handleChange}
                  className={`w-full bg-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 text-gray-800 transition-all appearance-none cursor-pointer ${errors.grade
                      ? "border-2 border-red-500 ring-red-500 focus:ring-red-500"
                      : "border-none focus:ring-[#0D1D85]/20"
                    }`}
                >
                  <option value="">
                    Select Grade
                  </option>
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-[#0D1D85]">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
              {errors.grade && (
                <span className="text-red-700 text-xs font-bold mt-1 block">
                  {errors.grade}
                </span>
              )}
            </div>

            {/* MESSAGE (Optional, usually no validation needed) */}
            <div>
              <label className="block text-[#0D1D85] font-semibold mb-2">
                Message:
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 rounded-xl bg-white border-none focus:outline-none focus:ring-2 focus:ring-[#0D1D85]/20 resize-none"
              />
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#0D1D85] cursor-pointer text-white py-3 px-12 rounded-full font-semibold hover:bg-[#071257] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      ></path>
                    </svg>
                    <span>Submitting...</span>
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </div>

            {errorMsg && (
              <p className="text-red-700 font-semibold text-center mt-2 text-sm">{errorMsg}</p>
            )}

            {successMsg && (
              <p className="text-green-700 font-semibold text-center mt-2 text-sm">{successMsg}</p>
            )}
          </form>
        </div>
      </div>

      <PaymentPromptModal
        isOpen={showPayModal}
        onClose={handleModalClose}
        formData={submittedData}
      />
    </section>
  );
};

export default ContactSection;
