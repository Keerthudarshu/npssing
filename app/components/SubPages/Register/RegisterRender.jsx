"use client";
import React, { useState, useRef } from "react";
import { FaArrowRight, FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Script from "next/script";
import CarouselCard from "../../CarouselCard";
import { validateChildDob, getDobInputBounds } from "../../../lib/dobValidation";
import { validateName, hasInvalidNameChars } from "../../../lib/nameValidation.js";
import PhoneOtpInput from "../../common/PhoneOtpInput";

// --- Theme Constants ---
const THEME = {
  darkBlue: "#0D1D85",
  yellow: "#FFC233",
  bg: "#F4F6FF",
};

// --- Mock Data ---
const carouselData = {
  set1: [
    "/assets/applynow/applynow1.jpg",
    "/assets/applynow/applynow2.jpg",
    /*"https://res.cloudinary.com/djwbvokes/image/upload/v1765187188/public_speach_new1_aumnaj.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1764919540/img8_klflt3.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1764919541/img10_pmdyra.png",*/
  ],
  set2: [
    "/assets/applynow/applynow3.jpg",
    "/assets/applynow/applynow4.jpg",
    /*"https://res.cloudinary.com/djwbvokes/image/upload/v1764919540/img2_mqa3dd.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1764919542/img11_xfaehg.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1764919542/img4_illlns.png",*/
  ],
  set3: [
    "/assets/applynow/applynow5.jpg",
    "/assets/applynow/applynow6.jpg",
    /*"https://res.cloudinary.com/djwbvokes/image/upload/v1764919541/img1_efs0dk.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1764919543/img3_dxx0a8.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1764919545/img7_t19acz.png",*/
  ],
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

export default function RegistrationRender() {
  const router = useRouter();
  const { min: dobMin, max: dobMax } = getDobInputBounds();
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form Data State
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    studentDob: "",
    phone: "",
    email: "",
    grade: "",
  });

  // Validation Error State
  const [errors, setErrors] = useState({});
  const [isMobileVerified, setIsMobileVerified] = useState(false);

  // Synchronous double-click guard & stable registration idempotency key
  const isSubmittingRef = useRef(false);
  const registrationKeyRef = useRef(null);

  const getRegistrationKey = () => {
    if (!registrationKeyRef.current) {
      registrationKeyRef.current = `reg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    }
    return registrationKeyRef.current;
  };



  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Real-time validation for name fields while typing or pasting
    if (name === "parentName" || name === "studentName") {
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Student Name";
      if (hasInvalidNameChars(value)) {
        setErrors((prev) => ({
          ...prev,
          [name]: `${fieldLabel} can only contain letters, spaces, hyphens, and apostrophes.`,
        }));
        return;
      }
    }

    // Clear error for the field being typed in
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === "parentName" || name === "studentName") {
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Student Name";
      if (value && typeof value === "string" && value.trim()) {
        const check = validateName(value, fieldLabel);
        if (!check.isValid) {
          setErrors((prev) => ({ ...prev, [name]: check.error }));
        }
      }
    }
  };

  const handlePaste = (e) => {
    const { name } = e.target;
    if (name === "parentName" || name === "studentName") {
      const pasted = e.clipboardData?.getData("text") || "";
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Student Name";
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
    setFormData((prev) => ({ ...prev, phone: val }));

    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  };

  // --- Logic to finalize registration AFTER payment ---
  const handlePaymentSuccess = async (response, recordId) => {
    isSubmittingRef.current = true;
    try {
      const payload = {
        ...formData,
        paymentId: response.razorpay_payment_id,
        orderId: response.razorpay_order_id,
        signature: response.razorpay_signature,
        recordId: recordId,
      };

      const res = await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        if (typeof window !== "undefined" && window.dataLayer) {
          window.dataLayer.push({
            event: "form_submit",
            formType: "Registration Form",
            inputs: { grade: formData.grade },
          });
        }
        if (typeof window !== "undefined") {
          try {
            sessionStorage.setItem(
              "nps_application_auth",
              JSON.stringify({
                recordId,
                paymentId: response.razorpay_payment_id,
                studentName: formData.studentName,
                grade: formData.grade,
              })
            );
          } catch (e) {}
        }
        router.push(`/application-form?recordId=${encodeURIComponent(recordId)}&paymentId=${encodeURIComponent(response.razorpay_payment_id)}`);
      } else {
        alert(
          "Payment successful, but server update failed. Please contact support.",
        );
      }
    } catch (error) {
      console.error(error);
      alert("Registration confirmation failed.");
      isSubmittingRef.current = false;
    } finally {
      setLoading(false);
    }
  };

  // --- Logic to Initiate Lead & Open Razorpay ---
  const handleSubmit = async (e) => {
    if (isSubmittingRef.current) return;
    e.preventDefault();
    setLoading(true);
    setErrors({}); // Reset errors

    // --- VALIDATION LOGIC ---
    const newErrors = {};

    // 1. Validate Parent's Name
    const parentCheck = validateName(
      formData.parentName,
      "Parent's Name",
      "Parent’s Name is required."
    );
    if (!parentCheck.isValid) {
      newErrors.parentName = parentCheck.error;
    }

    // 2. Validate Student Name
    const studentCheck = validateName(
      formData.studentName,
      "Student Name",
      "Student Name is required."
    );
    if (!studentCheck.isValid) {
      newErrors.studentName = studentCheck.error;
    }

    // 3. Validate Student's Date of Birth
    const dobCheck = validateChildDob(formData.studentDob, "Student’s Date of Birth");
    if (!dobCheck.isValid) {
      newErrors.studentDob = dobCheck.error;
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
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required.";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    } else if (!isMobileVerified) {
      newErrors.phone =
        "Please verify your mobile number with WhatsApp OTP before proceeding to payment.";
    }

    // 6. Validate Grade
    if (!formData.grade) {
      newErrors.grade = "Please select a grade.";
    }

    // Stop if errors exist
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    isSubmittingRef.current = true;
    try {
      // 1. Save Initial "Pending" Data to Airtable
      const initRes = await fetch("/api/register/initiate", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          parentName: formData.parentName.trim(),
          studentName: formData.studentName.trim(),
          mobileVerified: true,
          idempotencyKey: getRegistrationKey(),
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (!initRes.ok) {
        const errData = await initRes.json().catch(() => null);
        throw new Error(errData?.error || "Failed to save initial data");
      }

      const initData = await initRes.json();
      const tempRecordId = initData.recordId;

      // 2. Create Razorpay Order linked to the Application Lead
      const orderRes = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recordId: tempRecordId,
          studentName: formData.studentName,
          parentName: formData.parentName,
          phone: formData.phone,
          email: formData.email,
          grade: formData.grade,
          source: "Admission Registration",
        }),
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        alert(orderData?.error || "Error creating order. Please try again.");
        isSubmittingRef.current = false;
        setLoading(false);
        return;
      }

      if (typeof window === "undefined" || typeof window.Razorpay !== "function") {
        alert("Payment gateway is still loading. Please wait a moment and try again.");
        isSubmittingRef.current = false;
        setLoading(false);
        return;
      }

      // 3. Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "NPS Singanayakanahalli",
        description: "Application Fee",
        order_id: orderData.id,
        handler: function (response) {
          handlePaymentSuccess(response, tempRecordId);
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            isSubmittingRef.current = false;
            console.log("Payment cancelled. Lead captured as pending.");
          },
        },
        prefill: {
          name: formData.studentName,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: THEME.darkBlue,
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on("payment.failed", function (response) {
        alert("Payment Failed: " + response.error.description);
        isSubmittingRef.current = false;
        setLoading(false);
      });

      rzp1.open();
    } catch (error) {
      console.error(error);
      alert("Something went wrong initializing the transaction.");
      isSubmittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <>
      <Script
        id="razorpay-checkout-js"
        src="https://checkout.razorpay.com/v1/checkout.js"
      />

      <div
        className="min-h-screen bg-[#F4F5FF] flex justify-center items-center py-12 px-4"
      >
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* --- LEFT SECTION: Carousels --- */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="w-full h-48 md:h-56 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
              <CarouselCard images={carouselData.set1} />
            </div>
            <div className="w-full h-48 md:h-56 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
              <CarouselCard images={carouselData.set2} />
            </div>
            <div className="w-full h-48 md:h-56 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
              <CarouselCard images={carouselData.set3} />
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-[#0D1D85] text-white py-4 rounded-xl font-bold text-lg flex justify-between items-center px-8 hover:bg-[#071257] hover:opacity-95 transition-all shadow-lg mt-2 group cursor-pointer"
            >
              <span>Admission Process</span>
              <span className="bg-white/20 rounded-full p-2 group-hover:translate-x-1 transition-transform">
                <FaArrowRight />
              </span>
            </button>
          </div>

          <div className="max-lg:hidden lg:col-span-2"></div>

          {/* --- RIGHT SECTION: Registration / Apply Now Form --- */}
          <div
            className="bg-[#FFC233] rounded-[28px] sm:rounded-[32px] p-5 sm:p-8 shadow-2xl sticky top-8 lg:col-span-5"
          >
            {/* Form Header */}
            <div className="text-center pb-3.5 shrink-0 px-4 sm:px-8 pt-1 sm:pt-0">
              {/* Main Heading: School Name */}
              <h2
                className="text-lg sm:text-2xl font-black text-[#0D1D85] uppercase tracking-wide leading-tight"
              >
                National Public School Singanayakanahalli
              </h2>

              {/* Academic Year Badge */}
              <div className="mt-1.5 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 bg-[#0D1D85] text-white text-xs sm:text-sm font-bold px-3 py-0.5 rounded-full shadow-xs tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC233]" aria-hidden="true" />
                  AY 2027–28
                </span>
              </div>

              {/* Secondary Heading: Apply Now */}
              <div className="mt-2 flex items-center justify-center gap-2">
                <div className="h-px bg-[#0D1D85]/25 w-6 sm:w-10"></div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0D1D85] uppercase tracking-widest">
                  Apply Now
                </h3>
                <div className="h-px bg-[#0D1D85]/25 w-6 sm:w-10"></div>
              </div>

              {/* Subtitle */}
              <p className="text-[#0D1D85]/85 text-xs sm:text-sm mt-1 leading-normal max-w-sm mx-auto">
                Fill in the details below and our admissions team will get back to you.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 text-[#0D1D85]"
              noValidate
            >
              {/* 1. PARENT'S NAME */}
              <div>
                <label
                  htmlFor="register-parentName"
                  className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
                >
                  Parent’s Name: <span className="text-red-700">*</span>
                </label>
                <input
                  id="register-parentName"
                  name="parentName"
                  type="text"
                  value={formData.parentName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  onPaste={handlePaste}
                  placeholder="Enter parent's name"
                  className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition placeholder-gray-400 focus:outline-none focus:ring-2 ${
                    errors.parentName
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

              {/* 2. STUDENT NAME */}
              <div>
                <label
                  htmlFor="register-studentName"
                  className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
                >
                  Student Name: <span className="text-red-700">*</span>
                </label>
                <input
                  id="register-studentName"
                  name="studentName"
                  type="text"
                  value={formData.studentName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  onPaste={handlePaste}
                  placeholder="Enter student's name"
                  className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition placeholder-gray-400 focus:outline-none focus:ring-2 ${
                    errors.studentName
                      ? "border-2 border-red-500 ring-red-500"
                      : "border-none focus:ring-[#0D1D85]/20"
                  }`}
                />
                {errors.studentName && (
                  <span className="text-red-700 text-xs font-bold mt-1 block">
                    {errors.studentName}
                  </span>
                )}
              </div>

              {/* 3. STUDENT'S DATE OF BIRTH */}
              <div>
                <label
                  htmlFor="register-studentDob"
                  className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
                >
                  Student’s Date of Birth: <span className="text-red-700">*</span>
                </label>
                <input
                  id="register-studentDob"
                  name="studentDob"
                  type="date"
                  min={dobMin}
                  max={dobMax}
                  value={formData.studentDob}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition cursor-pointer focus:outline-none focus:ring-2 ${
                    errors.studentDob
                      ? "border-2 border-red-500 ring-red-500"
                      : "border-none focus:ring-[#0D1D85]/20"
                  }`}
                />
                {errors.studentDob && (
                  <span className="text-red-700 text-xs font-bold mt-1 block">
                    {errors.studentDob}
                  </span>
                )}
              </div>

              {/* 4. EMAIL */}
              <div>
                <label
                  htmlFor="register-email"
                  className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
                >
                  Email: <span className="text-red-700">*</span>
                </label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition placeholder-gray-400 focus:outline-none focus:ring-2 ${
                    errors.email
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

              {/* 5. PHONE NUMBER & WHATSAPP OTP */}
              <PhoneOtpInput
                id="register-phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                isVerified={isMobileVerified}
                setIsVerified={setIsMobileVerified}
                error={errors.phone}
                onResetError={() => {
                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: "" }));
                  }
                }}
              />

              {/* 6. GRADE SELECTION */}
              <div>
                <label
                  htmlFor="register-grade"
                  className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
                >
                  Grade Applying for: <span className="text-red-700">*</span>
                </label>
                <div className="relative">
                  <select
                    id="register-grade"
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    className={`w-full bg-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 text-gray-800 transition-all appearance-none cursor-pointer text-sm md:text-base ${
                      errors.grade
                        ? "border-2 border-red-500 ring-red-500"
                        : "border-none focus:ring-[#0D1D85]/20"
                    }`}
                  >
                    <option value="">Select Grade</option>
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

              {/* 7. Submit / Continue Button */}
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#0D1D85] hover:bg-[#071257] cursor-pointer text-white py-3 px-14 rounded-full font-bold text-base shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Continue</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] relative shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden flex flex-col">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-400 hover:bg-red-50 p-2 rounded-full transition-colors z-20 cursor-pointer"
            >
              <FaTimes size={24} />
            </button>

            <div className="overflow-y-auto flex-1">
              <div className="p-8 md:p-12 text-[#0D1D85]">
                <h2 className="text-2xl md:text-3xl font-bold text-center underline decoration-2 underline-offset-4 mb-8 mr-8 md:mr-0">
                  NPS Singanayakanahalli Admission Process
                </h2>
                <div className="space-y-6 text-sm md:text-base leading-relaxed">
                  <p>
                    <strong>Registration for admissions:</strong> Parents
                    seeking admission to National Public School -
                    Singanayakanahalli are requested to fill in the online
                    registration form.
                  </p>
                  <p>
                    <strong>Registration Process:</strong> Filling of form, fee
                    payment and then submit the application form online. After
                    submitting the application form online, the required
                    documents to be submitted at the school office.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
