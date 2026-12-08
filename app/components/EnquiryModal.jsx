"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import {
  FaTimes,
  FaCheckCircle,
  FaExclamationCircle,
  FaWhatsapp,
  FaCheck,
  FaSpinner,
} from "react-icons/fa";
import { validateChildDob, getDobInputBounds } from "../lib/dobValidation";
import { validateName, hasInvalidNameChars } from "../lib/nameValidation.js";

// Default Grade options
const DEFAULT_FIELDS = {
  grades: [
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
  ],
};

export default function EnquiryModal({
  onSubmit,
  apiEndpoint = "/api/contactEmail",
  fields = DEFAULT_FIELDS,
}) {
  const pathname = usePathname();
  const isStudioRoute = pathname?.startsWith("/studio") || pathname?.startsWith("/admin");

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  // Separate tracking states for scroll percentage and timer
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [timerElapsed, setTimerElapsed] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    childDob: "",
    email: "",
    mobile: "",
    grade: "",
    message: "",
    agreeConsent: false,
  });

  const [errors, setErrors] = useState({});

  // OTP Verification States
  const [isMobileVerified, setIsMobileVerified] = useState(false);
  const [verifiedPhone, setVerifiedPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSessionToken, setOtpSessionToken] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [otpStatus, setOtpStatus] = useState({ type: "", text: "" });

  // OTP Resend Countdown Timer
  useEffect(() => {
    if (otpTimer <= 0) return;
    const interval = setInterval(() => {
      setOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [otpTimer]);

  const modalRef = useRef(null);
  const formScrollRef = useRef(null);
  const timerRef = useRef(null);
  const isSubmittingRef = useRef(false);
  const submissionKeyRef = useRef(null);

  const getSubmissionKey = () => {
    if (!submissionKeyRef.current) {
      submissionKeyRef.current = `popup_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    }
    return submissionKeyRef.current;
  };

  // Open Modal Handler with Session Guard
  const triggerModalOpen = useCallback(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("nps_enquiry_modal_seen")) return;

    sessionStorage.setItem("nps_enquiry_modal_seen", "true");
    setIsOpen(true);
  }, []);

  // Programmatic & URL trigger for direct access / testing
  useEffect(() => {
    if (typeof window === "undefined" || isStudioRoute) return;

    if (
      window.location.search.includes("enquiry=open") ||
      window.location.hash === "#enquiry-popup"
    ) {
      setIsOpen(true);
    }

    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-enquiry-modal", handleOpen);
    return () => window.removeEventListener("open-enquiry-modal", handleOpen);
  }, [isStudioRoute]);

  // Scroll & Timer Trigger Setup with Cleanup
  useEffect(() => {
    if (typeof window === "undefined" || isStudioRoute) return;

    // Do not set listeners if already triggered once per session
    if (sessionStorage.getItem("nps_enquiry_modal_seen")) {
      return;
    }

    // Timer trigger: 8 seconds
    timerRef.current = setTimeout(() => {
      setTimerElapsed(true);
      triggerModalOpen();
    }, 8000);

    // Scroll trigger: 40% down the page
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;

      if (scrollHeight > 0) {
        const scrolled = (scrollTop / scrollHeight) * 100;
        setScrollPercentage(Math.round(scrolled));

        if (scrolled >= 40) {
          triggerModalOpen();
          window.removeEventListener("scroll", handleScroll);
          if (timerRef.current) clearTimeout(timerRef.current);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [triggerModalOpen, isStudioRoute]);

  // Modal Open Effects: Body Scroll Lock, Focus Trap & Escape Listener
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Pause Lenis smooth scrolling so mouse wheel works inside the modal
    if (typeof window !== "undefined" && typeof window.lenis?.stop === "function") {
      window.lenis.stop();
    }

    const handleKeyDown = (e) => {
      // Escape key closes modal
      if (e.key === "Escape") {
        handleClose();
        return;
      }

      // Focus Trap within modal
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement?.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement?.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Auto-focus first input element for optimal accessibility
    const firstInput = modalRef.current?.querySelector("input");
    firstInput?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      if (typeof window !== "undefined" && typeof window.lenis?.start === "function") {
        window.lenis.start();
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  // General Input Change Handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: val }));

    // Real-time validation for name fields while typing or pasting
    if (name === "parentName" || name === "childName") {
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Child Name";
      if (hasInvalidNameChars(val)) {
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
    if (statusMessage.text && statusMessage.type === "error") {
      setStatusMessage({ type: "", text: "" });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === "parentName" || name === "childName") {
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Child Name";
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
    if (name === "parentName" || name === "childName") {
      const pasted = e.clipboardData?.getData("text") || "";
      const fieldLabel = name === "parentName" ? "Parent's Name" : "Child Name";
      if (hasInvalidNameChars(pasted)) {
        setErrors((prev) => ({
          ...prev,
          [name]: `${fieldLabel} can only contain letters, spaces, hyphens, and apostrophes.`,
        }));
      }
    }
  };

  // Mobile Input Change Handler
  const handleMobileChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, mobile: val }));

    // Reset verification if the phone number is changed after being verified
    if (isMobileVerified && val !== verifiedPhone) {
      setIsMobileVerified(false);
      setVerifiedPhone("");
      setOtpSent(false);
      setOtp("");
      setOtpSessionToken("");
      setOtpStatus({ type: "", text: "" });
    }

    if (errors.mobile) {
      setErrors((prev) => ({ ...prev, mobile: "" }));
    }
  };

  // OTP Input Change Handler (digits only, max 6)
  const handleOtpChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
    setOtp(val);
    if (otpStatus.type === "error") {
      setOtpStatus({ type: "", text: "" });
    }
  };

  // Allow user to change mobile number after verification
  const handleChangeNumber = () => {
    setIsMobileVerified(false);
    setVerifiedPhone("");
    setOtpSent(false);
    setOtp("");
    setOtpSessionToken("");
    setOtpStatus({ type: "", text: "" });
  };

  // Trigger Send OTP via WhatsApp (Interakt)
  const handleSendOtp = async () => {
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) {
      setErrors((prev) => ({ ...prev, mobile: "Mobile Number is required" }));
      return;
    }
    if (!phoneRegex.test(formData.mobile.trim())) {
      setErrors((prev) => ({
        ...prev,
        mobile: "Please enter a valid 10-digit mobile number",
      }));
      return;
    }

    setIsSendingOtp(true);
    setOtpStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formData.mobile.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send OTP. Please try again.");
      }

      setOtpSent(true);
      setOtpSessionToken(data.sessionToken);
      setOtpTimer(30);
      setOtpStatus({
        type: "info",
        text: `OTP sent via WhatsApp to +91 ${formData.mobile.trim()}`,
      });
    } catch (err) {
      setOtpStatus({
        type: "error",
        text: err.message || "Failed to send OTP. Please try again.",
      });
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Verify OTP against server HMAC token
  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      setOtpStatus({
        type: "error",
        text: "Please enter the complete 6-digit OTP.",
      });
      return;
    }

    setIsVerifyingOtp(true);
    setOtpStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formData.mobile.trim(),
          otp: otp.trim(),
          sessionToken: otpSessionToken,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Incorrect OTP. Please try again.");
      }

      setIsMobileVerified(true);
      setVerifiedPhone(formData.mobile.trim());
      setOtpSent(false);
      setOtp("");
      setErrors((prev) => ({ ...prev, mobile: "" }));
      setOtpStatus({
        type: "success",
        text: "Mobile number verified successfully!",
      });
    } catch (err) {
      setOtpStatus({
        type: "error",
        text: err.message || "Incorrect OTP. Please check and try again.",
      });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};

    // 1. Parent's Name
    const parentCheck = validateName(
      formData.parentName,
      "Parent's Name",
      "Parent's Name is required"
    );
    if (!parentCheck.isValid) {
      newErrors.parentName = parentCheck.error;
    }

    // 2. Child's Name
    const childCheck = validateName(
      formData.childName,
      "Child's Name",
      "Child's Name is required"
    );
    if (!childCheck.isValid) {
      newErrors.childName = childCheck.error;
    }

    // 3. Child's Date of Birth
    const dobCheck = validateChildDob(formData.childDob, "Child’s Date of Birth");
    if (!dobCheck.isValid) {
      newErrors.childDob = dobCheck.error;
    }

    // 4. Email Address
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    // 5. Mobile Number & OTP Verification
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile Number is required";
    } else if (!phoneRegex.test(formData.mobile.trim())) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number";
    } else if (!isMobileVerified || formData.mobile.trim() !== verifiedPhone) {
      newErrors.mobile = "Please verify your mobile number with WhatsApp OTP before submitting";
    }

    // 6. Grade
    if (!formData.grade) {
      newErrors.grade = "Please select Grade applying for";
    }

    // 7. Consent Checkbox
    if (!formData.agreeConsent) {
      newErrors.agreeConsent = "Please agree to receive enquiry information to proceed";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form Submission Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    if (!validateForm()) return;

    isSubmittingRef.current = true;
    setLoading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const idempotencyKey = getSubmissionKey();

      if (onSubmit) {
        await onSubmit({
          ...formData,
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          parentName: formData.parentName.trim(),
          childName: formData.childName.trim(),
          mobileVerified: true,
          idempotencyKey,
        });
      } else {
        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            parentName: formData.parentName.trim(),
            childName: formData.childName.trim(),
            childDob: formData.childDob,
            dob: formData.childDob,
            fullName: `${formData.parentName.trim()} (Child: ${formData.childName.trim()}, DOB: ${formData.childDob})`,
            email: formData.email.trim(),
            phoneNumber: formData.mobile.trim(),
            mobile: formData.mobile.trim(),
            mobileVerified: true,
            grade: formData.grade,
            message: formData.message.trim(),
            source: "Popup Enquiry Form Modal",
            idempotencyKey,
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => null);
          throw new Error(
            errData?.error || "Failed to submit enquiry. Please try again later."
          );
        }
      }

      // Track in GTM DataLayer
      if (typeof window !== "undefined" && window.dataLayer) {
        window.dataLayer.push({
          event: "enquiry_form_submit",
          form_name: "Popup Enquiry Form Modal",
          grade: formData.grade,
          mobile_verified: true,
        });
      }

      setStatusMessage({
        type: "success",
        text: "Thank you for your enquiry! Our admissions team will reach out to you shortly.",
      });

      // Clear Form after successful submission
      setFormData({
        parentName: "",
        childName: "",
        childDob: "",
        email: "",
        mobile: "",
        grade: "",
        message: "",
        agreeConsent: false,
      });

      // Clear OTP States
      setIsMobileVerified(false);
      setVerifiedPhone("");
      setOtpSent(false);
      setOtp("");
      setOtpSessionToken("");
      setOtpTimer(0);
      setOtpStatus({ type: "", text: "" });

      // Rotate idempotency key so a new submission gets a fresh key
      submissionKeyRef.current = `popup_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      // Automatically close modal after 3 seconds on success
      setTimeout(() => {
        handleClose();
        setStatusMessage({ type: "", text: "" });
      }, 3000);
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err.message || "An error occurred while submitting. Please try again.",
      });
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  if (isStudioRoute || !isOpen) return null;

  const { min: dobMin, max: dobMax } = getDobInputBounds();

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      data-lenis-prevent="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg bg-[#FFC233] p-5 sm:p-8 rounded-[28px] sm:rounded-[32px] shadow-2xl overflow-hidden transform transition-all duration-300 scale-100 max-h-[92vh] flex flex-col"
        data-lenis-prevent="true"
        onWheel={(e) => {
          if (formScrollRef.current && !formScrollRef.current.contains(e.target)) {
            formScrollRef.current.scrollTop += e.deltaY;
          }
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#0D1D85] hover:text-red-700 bg-white/80 hover:bg-white active:scale-95 rounded-full transition-all cursor-pointer shadow-sm hover:shadow-md z-30 focus:outline-none focus:ring-2 focus:ring-[#0D1D85]"
        >
          <FaTimes className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
        </button>

        {/* Modal Header */}
        <div className="text-center pb-3.5 shrink-0 px-9 sm:px-12 pt-1 sm:pt-0">
          {/* Main Heading: School Name */}
          <h2
            id="enquiry-modal-title"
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

          {/* Secondary Heading: Enquiry Form */}
          <div className="mt-2 flex items-center justify-center gap-2">
            <div className="h-px bg-[#0D1D85]/25 w-6 sm:w-10"></div>
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0D1D85] uppercase tracking-widest">
              Enquiry Form
            </h3>
            <div className="h-px bg-[#0D1D85]/25 w-6 sm:w-10"></div>
          </div>

          {/* Subtitle */}
          <p className="text-[#0D1D85]/85 text-xs sm:text-sm mt-1 leading-normal max-w-sm mx-auto">
            Fill in the details below and our admissions team will get back to you.
          </p>
        </div>

        {/* Scrollable Form Body */}
        <div
          ref={formScrollRef}
          className="overflow-y-auto flex-1 pr-2 sm:pr-3 custom-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:[scrollbar-width:thin] sm:[&::-webkit-scrollbar]:block"
          data-lenis-prevent="true"
          style={{ overscrollBehavior: "contain" }}
        >
          {/* Success / Error Message Banner */}
          {statusMessage.text && (
            <div
              className={`mb-4 p-3.5 rounded-xl flex items-center gap-3 text-sm font-semibold shadow-xs ${statusMessage.type === "success"
                  ? "bg-white text-green-800 border border-green-300"
                  : "bg-white text-red-800 border border-red-300"
                }`}
            >
              {statusMessage.type === "success" ? (
                <FaCheckCircle className="shrink-0 text-green-600 text-lg" />
              ) : (
                <FaExclamationCircle className="shrink-0 text-red-600 text-lg" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-[#0D1D85]" noValidate>
            {/* 1. Parent's Name */}
            <div>
              <label
                htmlFor="enquiry-parentName"
                className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
              >
                Parent’s Name: <span className="text-red-700">*</span>
              </label>
              <input
                id="enquiry-parentName"
                name="parentName"
                type="text"
                value={formData.parentName}
                onChange={handleChange}
                onBlur={handleBlur}
                onPaste={handlePaste}
                placeholder="Enter parent's name"
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition placeholder-gray-400 focus:outline-none focus:ring-2 ${errors.parentName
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

            {/* 2. Child's Name */}
            <div>
              <label
                htmlFor="enquiry-childName"
                className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
              >
                Child Name: <span className="text-red-700">*</span>
              </label>
              <input
                id="enquiry-childName"
                name="childName"
                type="text"
                value={formData.childName}
                onChange={handleChange}
                onBlur={handleBlur}
                onPaste={handlePaste}
                placeholder="Enter child's name"
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition placeholder-gray-400 focus:outline-none focus:ring-2 ${errors.childName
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

            {/* 3. Child's Date of Birth */}
            <div>
              <label
                htmlFor="enquiry-childDob"
                className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
              >
                Child’s Date of Birth: <span className="text-red-700">*</span>
              </label>
              <input
                id="enquiry-childDob"
                name="childDob"
                type="date"
                min={dobMin}
                max={dobMax}
                value={formData.childDob}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition cursor-pointer focus:outline-none focus:ring-2 ${errors.childDob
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

            {/* 4. Email */}
            <div>
              <label
                htmlFor="enquiry-email"
                className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
              >
                Email: <span className="text-red-700">*</span>
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className={`w-full px-4 py-3 rounded-xl bg-white text-gray-800 text-sm md:text-base transition placeholder-gray-400 focus:outline-none focus:ring-2 ${errors.email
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

            {/* 5. Phone Number & WhatsApp OTP */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="enquiry-mobile"
                  className="block text-[#0D1D85] font-semibold text-sm md:text-base"
                >
                  Phone Number: <span className="text-red-700">*</span>
                </label>
                {isMobileVerified && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-full shadow-xs">
                    <FaCheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    Verified
                  </span>
                )}
              </div>

              <div
                className={`flex rounded-xl overflow-hidden bg-white shadow-xs focus-within:ring-2 transition-all ${
                  errors.mobile
                    ? "border-2 border-red-500 ring-2 ring-red-500 focus-within:ring-red-500"
                    : isMobileVerified
                    ? "border-2 border-emerald-500 ring-1 ring-emerald-400"
                    : "focus-within:ring-[#0D1D85]/30"
                }`}
              >
                <span className="inline-flex items-center px-3.5 bg-gray-100 text-gray-700 font-semibold text-sm border-r border-gray-200 select-none shrink-0">
                  +91
                </span>
                <input
                  id="enquiry-mobile"
                  name="mobile"
                  type="tel"
                  maxLength={10}
                  value={formData.mobile}
                  onChange={handleMobileChange}
                  readOnly={isMobileVerified}
                  placeholder="10-digit mobile number"
                  className={`w-full min-w-0 px-3.5 py-3 text-gray-800 text-sm md:text-base outline-none ${
                    isMobileVerified ? "bg-emerald-50/40 cursor-default" : "bg-white"
                  }`}
                />

                {/* Right Action: Send OTP button or Change button */}
                <div className="flex items-center pr-2 shrink-0">
                  {isMobileVerified ? (
                    <button
                      type="button"
                      onClick={handleChangeNumber}
                      className="text-xs text-[#0D1D85] hover:text-[#071257] font-bold underline px-2 py-1 cursor-pointer transition-colors"
                    >
                      Change
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={isSendingOtp || formData.mobile.length !== 10}
                      title={formData.mobile.length !== 10 ? "Enter 10-digit number first" : "Send OTP via WhatsApp"}
                      className="inline-flex items-center gap-1.5 bg-[#0D1D85] hover:bg-[#071257] text-white text-xs font-bold px-3 py-2 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs active:scale-95"
                    >
                      {isSendingOtp ? (
                        <>
                          <FaSpinner className="animate-spin w-3 h-3" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <FaWhatsapp className="w-3.5 h-3.5 text-green-400" />
                          <span>{otpSent ? "Resend" : "Get OTP"}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {errors.mobile && (
                <span className="text-red-700 text-xs font-bold mt-1 block">
                  {errors.mobile}
                </span>
              )}

              {/* Inline OTP Verification Box */}
              {otpSent && !isMobileVerified && (
                <div className="mt-2.5 p-3.5 bg-white/95 border border-[#0D1D85]/20 rounded-xl shadow-xs space-y-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#0D1D85] flex items-center gap-1.5">
                      <FaWhatsapp className="text-green-600 text-sm" />
                      Enter WhatsApp OTP:
                    </span>
                    {otpTimer > 0 ? (
                      <span className="text-gray-500 font-medium text-[11px]">
                        Resend in <strong className="text-[#0D1D85]">{otpTimer}s</strong>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={isSendingOtp}
                        className="text-[11px] font-bold text-[#0D1D85] hover:underline cursor-pointer"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={6}
                      value={otp}
                      onChange={handleOtpChange}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          if (otp.length === 6 && !isVerifyingOtp) {
                            handleVerifyOtp();
                          }
                        }
                      }}
                      placeholder="• • • • • •"
                      className="flex-1 px-3 py-2 text-center text-base tracking-[0.35em] font-mono font-bold bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1D85] text-gray-800"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyOtp}
                      disabled={isVerifyingOtp || otp.length !== 6}
                      className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-xs flex items-center gap-1.5 active:scale-95"
                    >
                      {isVerifyingOtp ? (
                        <>
                          <FaSpinner className="animate-spin w-3 h-3" />
                          <span>Verifying...</span>
                        </>
                      ) : (
                        <>
                          <FaCheck className="w-3 h-3" />
                          <span>Verify</span>
                        </>
                      )}
                    </button>
                  </div>

                  {otpStatus.text && (
                    <div
                      className={`text-xs font-medium flex items-center gap-1.5 ${
                        otpStatus.type === "success"
                          ? "text-emerald-700"
                          : otpStatus.type === "error"
                          ? "text-red-700 font-semibold"
                          : "text-[#0D1D85]"
                      }`}
                    >
                      {otpStatus.type === "error" ? (
                        <FaExclamationCircle className="shrink-0 text-red-600" />
                      ) : otpStatus.type === "success" ? (
                        <FaCheckCircle className="shrink-0 text-emerald-600" />
                      ) : null}
                      <span>{otpStatus.text}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 6. Grade Dropdown */}
            <div>
              <label
                htmlFor="enquiry-grade"
                className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
              >
                Grade Seeking Admission: <span className="text-red-700">*</span>
              </label>
              <div className="relative">
                <select
                  id="enquiry-grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  className={`w-full bg-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 text-gray-800 transition-all appearance-none cursor-pointer text-sm md:text-base ${errors.grade
                      ? "border-2 border-red-500 ring-red-500"
                      : "border-none focus:ring-[#0D1D85]/20"
                    }`}
                >
                  <option value="">Select Grade</option>
                  {fields.grades?.map((gr) => (
                    <option key={gr} value={gr}>
                      {gr}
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

            {/* 7. Message */}
            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-[#0D1D85] font-semibold text-sm md:text-base mb-1"
              >
                Message:
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter your message (optional)"
                className="w-full px-4 py-3 rounded-xl bg-white border-none focus:outline-none focus:ring-2 focus:ring-[#0D1D85]/20 text-gray-800 text-sm md:text-base resize-none"
              />
            </div>

            {/* 8. Consent Checkbox */}
            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  id="enquiry-agreeConsent"
                  name="agreeConsent"
                  type="checkbox"
                  checked={formData.agreeConsent}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded accent-[#0D1D85] text-[#0D1D85] focus:ring-[#0D1D85] cursor-pointer"
                />
                <span className="text-xs text-[#0D1D85] font-medium leading-snug select-none">
                  I agree to receive information regarding my submitted enquiry on{" "}
                  <strong className="text-[#0D1D85] font-bold">
                    National Public School Singanayakanahalli
                  </strong>
                </span>
              </label>
              {errors.agreeConsent && (
                <span className="text-red-700 text-xs font-bold mt-1 block pl-6">
                  {errors.agreeConsent}
                </span>
              )}
            </div>

            {/* 9. Submit Button (Dark Blue Pill) */}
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
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
