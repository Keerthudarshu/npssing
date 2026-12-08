"use client";
import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import PageMainTitle from "../common/PageMainTitle";
import { useRouter } from "next/navigation";
import PaymentPromptModal from "../PaymentPromptModal";
import { validateChildDob, getDobInputBounds } from "../../lib/dobValidation";
import { validateName, hasInvalidNameChars } from "../../lib/nameValidation.js";
import PhoneOtpInput from "../common/PhoneOtpInput";

// Define theme colors based on the provided images
const themeColors = {
  darkBlue: "#0D1D85",
  themeYellow: "#FFC233",
  lightBg: "#F4F6FF",
};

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

export default function ContactUsRender() {
  const router = useRouter();
  const { min: dobMin, max: dobMax } = getDobInputBounds();

  // --- Form Logic ---
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // State for form fields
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

  // --- State for Modal ---
  const [showPayModal, setShowPayModal] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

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

    // Clear error for this field if it exists when user types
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

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, phoneNumber: val }));

    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");
    setErrors({}); // Reset errors

    // --- VALIDATION LOGIC ---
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
      return;
    }

    // --- PROCEED IF VALID ---
    try {
      const payload = {
        parentName: formData.parentName.trim(),
        childName: formData.childName.trim(),
        childDob: formData.childDob,
        dob: formData.childDob,
        fullName: `${formData.parentName.trim()} (Child: ${formData.childName.trim()}, DOB: ${formData.childDob})`,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        mobile: formData.phoneNumber,
        mobileVerified: true,
        grade: formData.grade,
        message: formData.message,
        source: "Contact Us Page",
      };

      const res = await fetch("/api/contactEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        // Fire GTM Event
        if (typeof window !== "undefined" && window.dataLayer) {
          window.dataLayer.push({
            event: "form_submit",
            inputs: payload,
            formType: "Contact Us Page",
          });
        }

        // Prepare data for Modal
        const modalData = {
          name: formData.parentName.trim(),
          childName: formData.childName.trim(),
          childDob: formData.childDob,
          phone: formData.phoneNumber,
          mobile: formData.phoneNumber,
          email: formData.email,
          grade: formData.grade,
          message: formData.message,
        };

        // Open Modal
        setSubmittedData(modalData);
        setShowPayModal(true);

        // Reset Form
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
        setSuccessMsg("Thank you! Your message has been sent successfully.");
      } else {
        const errData = await res.json().catch(() => null);
        setErrorMsg(errData?.error || "Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Contact submission error:", error);
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccessMsg("");
        setErrorMsg("");
      }, 5000);
    }
  };

  const handleModalClose = () => {
    setShowPayModal(false);
  };

  // --- JSX Render ---
  return (
    <section className="min-h-screen pb-20 bg-[#F4F5FF]">
      {/* --- Header Section --- */}
      <PageMainTitle title={"Contact us"} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 items-start justify-between mt-10">
        {/* --- LEFT SIDE: Contact Information --- */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <InfoCard
            icon={<FaMapMarkerAlt className="text-white text-2xl" />}
            text="95/1, Singanayakanahalli, RTO Office Road, Yelahanka, Bangalore–560064"
            href="https://www.google.com/maps/place/National+Public+School+Singanayakanahalli/@13.142658,77.565719,14z/data=!4m6!3m5!1s0x3bae18abb785e9e3:0x42ac12bd778fc2de!8m2!3d13.1426582!4d77.565719!16s%2Fg%2F11g6jfj3hh?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDkzMC4wIKXMDSoASAFQAw%3D%3D"
          />
          <InfoCard
            icon={<FaPhoneAlt className="text-white text-xl" />}
            text={
              <a
                href="tel:+919663931330"
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                (+91) 9663931330
              </a>
            }
          />
          <InfoCard
            icon={<FaEnvelope className="text-white text-xl" />}
            text={
              <a
                href="mailto:info@npssing.com"
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                Email: info@npssing.com
              </a>
            }
          />
        </div>

        {/* --- RIGHT SIDE: Contact / Enquiry Form --- */}
        <div className="bg-white p-4 rounded-2xl w-full lg:w-auto">
          <div
            className="w-full lg:w-[480px] bg-[#FFC233] rounded-2xl p-7 md:p-8 shadow-lg relative z-10"
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
              noValidate // Disable default browser validation
            >
              {/* 1. PARENT'S NAME */}
              <div className="flex flex-col gap-1">
                <label className="text-[#0D1D85] font-bold text-sm md:text-base pl-1">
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
                  className={`w-full bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 text-gray-800 transition-all ${errors.parentName
                      ? "border-2 border-red-500 ring-red-500"
                      : "focus:ring-[#0D1D85]"
                    }`}
                />
                {errors.parentName && (
                  <span className="text-red-700 text-xs font-bold pl-1">
                    {errors.parentName}
                  </span>
                )}
              </div>

              {/* 2. CHILD NAME */}
              <div className="flex flex-col gap-1">
                <label className="text-[#0D1D85] font-bold text-sm md:text-base pl-1">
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
                  className={`w-full bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 text-gray-800 transition-all ${errors.childName
                      ? "border-2 border-red-500 ring-red-500"
                      : "focus:ring-[#0D1D85]"
                    }`}
                />
                {errors.childName && (
                  <span className="text-red-700 text-xs font-bold pl-1">
                    {errors.childName}
                  </span>
                )}
              </div>

              {/* 3. CHILD'S DATE OF BIRTH */}
              <div className="flex flex-col gap-1">
                <label className="text-[#0D1D85] font-bold text-sm md:text-base pl-1">
                  Child’s Date of Birth: <span className="text-red-700">*</span>
                </label>
                <input
                  type="date"
                  name="childDob"
                  value={formData.childDob}
                  onChange={handleChange}
                  min={dobMin}
                  max={dobMax}
                  className={`w-full bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 text-gray-800 transition-all cursor-pointer ${errors.childDob
                      ? "border-2 border-red-500 ring-red-500"
                      : "focus:ring-[#0D1D85]"
                    }`}
                />
                {errors.childDob && (
                  <span className="text-red-700 text-xs font-bold pl-1">
                    {errors.childDob}
                  </span>
                )}
              </div>

              {/* 4. EMAIL */}
              <div className="flex flex-col gap-1">
                <label className="text-[#0D1D85] font-bold text-sm md:text-base pl-1">
                  Email: <span className="text-red-700">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`w-full bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 text-gray-800 transition-all ${errors.email
                      ? "border-2 border-red-500 ring-red-500"
                      : "focus:ring-[#0D1D85]"
                    }`}
                />
                {errors.email && (
                  <span className="text-red-700 text-xs font-bold pl-1">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* 5. PHONE NUMBER & WHATSAPP OTP */}
              <div className="flex flex-col gap-1">
                <PhoneOtpInput
                  id="contact-phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  isVerified={isMobileVerified}
                  setIsVerified={setIsMobileVerified}
                  error={errors.phoneNumber}
                  inputPadding="py-2.5"
                  onResetError={() => {
                    if (errors.phoneNumber) {
                      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
                    }
                  }}
                />
              </div>

              {/* 6. GRADE SELECTION */}
              <div className="flex flex-col gap-1">
                <label className="text-[#0D1D85] font-bold text-sm md:text-base pl-1">
                  Grade Seeking Admission: <span className="text-red-700">*</span>
                </label>
                <div className="relative">
                  <select
                    name="grade"
                    required
                    value={formData.grade}
                    onChange={handleChange}
                    className={`w-full bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 text-gray-800 transition-all appearance-none cursor-pointer ${errors.grade
                        ? "border-2 border-red-500 ring-red-500 focus:ring-red-500"
                        : "focus:ring-[#0D1D85]"
                      }`}
                  >
                    <option value="" disabled>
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
                  <span className="text-red-700 text-xs font-bold pl-1">
                    {errors.grade}
                  </span>
                )}
              </div>

              {/* 7. MESSAGE */}
              <div className="flex flex-col gap-1">
                <label className="text-[#0D1D85] font-bold text-sm md:text-base pl-1">
                  Message:
                </label>
                <textarea
                  name="message"
                  rows="2"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Enter your message (optional)"
                  className="w-full bg-white rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0D1D85] text-gray-800 resize-none transition-all text-sm md:text-base"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="mt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#0D1D85] text-white font-bold text-lg py-3 px-16 rounded-full hover:bg-[#071257] transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-70 cursor-pointer"
                >
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </div>

              {/* Success/Error Message Feedback */}
              {errorMsg && (
                <p className="text-center font-semibold mt-2 text-red-600">
                  {errorMsg}
                </p>
              )}
              {successMsg && (
                <p className="text-center font-semibold mt-2 text-green-800">
                  {successMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      <PaymentPromptModal
        isOpen={showPayModal}
        onClose={handleModalClose}
        formData={submittedData}
      />
    </section>
  );
}

// --- Helper Components ---

function InfoCard({ icon, text, href }) {
  const content = (
    <>
      <div
        className="shrink-0 w-13 h-13 bg-[#0D1D85] rounded-full flex items-center justify-center shadow-md"
      >
        {icon}
      </div>

      <p className="text-[#0D1D85] font-bold text-lg">
        {text}
      </p>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white rounded-[2rem] p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="bg-white rounded-[2rem] p-6 flex items-center gap-6 shadow-sm">
      {content}
    </div>
  );
}
