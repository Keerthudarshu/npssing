"use client";
import React, { useState, useEffect } from "react";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaWhatsapp,
  FaCheck,
  FaSpinner,
} from "react-icons/fa";

export default function PhoneOtpInput({
  id = "phoneNumber",
  name = "phoneNumber",
  value = "",
  onChange,
  isVerified = false,
  setIsVerified,
  error = "",
  label = "Phone Number:",
  required = true,
  themeColor = "#0D1D85",
  inputPadding = "py-3",
  onResetError,
}) {
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSessionToken, setOtpSessionToken] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [otpStatus, setOtpStatus] = useState({ type: "", text: "" });
  const [verifiedPhone, setVerifiedPhone] = useState("");

  // Countdown timer effect for OTP resend cooldown
  useEffect(() => {
    if (otpTimer <= 0) return;
    const interval = setInterval(() => {
      setOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [otpTimer]);

  const handlePhoneInputChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);

    // If previously verified and user changed the number, reset verification status
    if (isVerified && val !== verifiedPhone) {
      if (setIsVerified) setIsVerified(false);
      setVerifiedPhone("");
      setOtpSent(false);
      setOtp("");
      setOtpSessionToken("");
      setOtpStatus({ type: "", text: "" });
    }

    if (onResetError) {
      onResetError();
    }

    if (onChange) {
      onChange({ target: { name, value: val } });
    }
  };

  const handleChangeNumber = () => {
    if (setIsVerified) setIsVerified(false);
    setVerifiedPhone("");
    setOtpSent(false);
    setOtp("");
    setOtpSessionToken("");
    setOtpStatus({ type: "", text: "" });
    if (onResetError) {
      onResetError();
    }
  };

  const handleOtpChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
    setOtp(val);
    if (otpStatus.type === "error") {
      setOtpStatus({ type: "", text: "" });
    }
  };

  const handleSendOtp = async () => {
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = (value || "").trim();

    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      setOtpStatus({
        type: "error",
        text: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    setIsSendingOtp(true);
    setOtpStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: cleanPhone }),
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
        text: `OTP sent via WhatsApp to +91 ${cleanPhone}`,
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
          phone: (value || "").trim(),
          otp: otp.trim(),
          sessionToken: otpSessionToken,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Incorrect OTP. Please try again.");
      }

      if (setIsVerified) setIsVerified(true);
      setVerifiedPhone((value || "").trim());
      setOtpSent(false);
      setOtp("");
      if (onResetError) {
        onResetError();
      }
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

  return (
    <div>
      {label && (
        <div className="flex items-center justify-between mb-1">
          <label
            htmlFor={id}
            className="block text-[#0D1D85] font-semibold text-sm md:text-base pl-1"
          >
            {label} {required && <span className="text-red-700">*</span>}
          </label>
          {isVerified && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-full shadow-xs">
              <FaCheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              Verified
            </span>
          )}
        </div>
      )}

      <div
        className={`flex rounded-xl overflow-hidden bg-white shadow-xs focus-within:ring-2 transition-all ${
          error
            ? "border-2 border-red-500 ring-2 ring-red-500 focus-within:ring-red-500"
            : isVerified
            ? "border-2 border-emerald-500 ring-1 ring-emerald-400"
            : "focus-within:ring-[#0D1D85]/30"
        }`}
      >
        <span className="inline-flex items-center px-3.5 bg-gray-100 text-gray-700 font-semibold text-sm border-r border-gray-200 select-none shrink-0">
          +91
        </span>
        <input
          id={id}
          name={name}
          type="tel"
          maxLength={10}
          value={value}
          onChange={handlePhoneInputChange}
          readOnly={isVerified}
          placeholder="10-digit mobile number"
          className={`w-full min-w-0 px-3.5 ${inputPadding} text-gray-800 text-sm md:text-base outline-none font-medium ${
            isVerified ? "bg-emerald-50/40 cursor-default" : "bg-white"
          }`}
        />

        <div className="flex items-center pr-2 shrink-0">
          {isVerified ? (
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
              disabled={isSendingOtp || (value || "").length !== 10}
              title={
                (value || "").length !== 10
                  ? "Enter 10-digit number first"
                  : "Send OTP via WhatsApp"
              }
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

      {error && (
        <span className="text-red-700 text-xs font-bold mt-1 block pl-1">
          {error}
        </span>
      )}

      {/* Inline OTP Verification Box */}
      {otpSent && !isVerified && (
        <div className="mt-2.5 p-3.5 bg-white/95 border border-[#0D1D85]/20 rounded-xl shadow-xs space-y-2.5">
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
  );
}
