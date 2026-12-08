"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Script from "next/script";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowRight,
  FaLock,
  FaSpinner,
  FaGraduationCap,
} from "react-icons/fa";

function ResumePaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isExpired, setIsExpired] = useState(false);
  const [alreadyPaid, setAlreadyPaid] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(3);

  // Fetch verified lead details on component mount
  useEffect(() => {
    if (!token) {
      setError("Payment token is missing. Please check your link.");
      setLoading(false);
      return;
    }

    const fetchDetails = async () => {
      try {
        const res = await fetch(`/api/register/resume?token=${encodeURIComponent(token)}`, {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        });
        const result = await res.json();

        if (!res.ok) {
          setError(result.error || "Invalid or expired payment link.");
          setIsExpired(!!result.expired);
          setLoading(false);
          return;
        }

        if (result.alreadyPaid) {
          setAlreadyPaid(true);
          setData(result);
          setLoading(false);
          return;
        }

        setData(result);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load resume payment data:", err);
        setError("Unable to connect to server. Please try again later.");
        setLoading(false);
      }
    };

    fetchDetails();
  }, [token]);

  // Auto-redirect countdown if already paid
  useEffect(() => {
    if (!alreadyPaid) return;
    if (redirectCountdown <= 0) {
      router.push("/application-form");
      return;
    }

    const timer = setInterval(() => {
      setRedirectCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [alreadyPaid, redirectCountdown, router]);

  // Trigger Razorpay Checkout directly with prefilled metadata
  const handlePayment = async () => {
    if (!data || !data.recordId) return;

    setPaying(true);

    try {
      // 1. Create order linked to this application recordId
      const orderRes = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recordId: data.recordId,
          studentName: data.studentName,
          parentName: data.parentName,
          phone: data.phone,
          email: data.email,
          grade: data.grade,
          source: "Resume Payment Link",
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || "Order creation failed");
      }

      if (typeof window === "undefined" || typeof window.Razorpay !== "function") {
        throw new Error("Payment gateway is still loading. Please try again in a moment.");
      }

      // 2. Open Razorpay Checkout modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "NPS Singanayakanahalli",
        description: "Admission Application Fee (AY 2027–28)",
        order_id: orderData.id,
        prefill: {
          name: data.studentName || data.parentName,
          email: data.email,
          contact: data.phone,
        },
        theme: { color: "#0D1D85" },
        handler: async function (paymentResponse) {
          // Webhook independently handles Airtable update.
          // Frontend also calls /api/register to notify server and immediately redirect.
          try {
            await fetch("/api/register", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                recordId: data.recordId,
                paymentId: paymentResponse.razorpay_payment_id,
                orderId: paymentResponse.razorpay_order_id,
                signature: paymentResponse.razorpay_signature,
                studentName: data.studentName,
                parentName: data.parentName,
                grade: data.grade,
                email: data.email,
                phone: data.phone,
              }),
            });
          } catch (e) {
            console.warn("Client confirmation notice sent:", e);
          }
          if (typeof window !== "undefined") {
            try {
              sessionStorage.setItem(
                "nps_application_auth",
                JSON.stringify({
                  recordId: data.recordId,
                  paymentId: paymentResponse.razorpay_payment_id,
                })
              );
            } catch (err) {}
          }
          router.push(`/application-form?recordId=${encodeURIComponent(data.recordId)}&paymentId=${encodeURIComponent(paymentResponse.razorpay_payment_id)}`);
        },
        modal: {
          ondismiss: function () {
            setPaying(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment initialization error:", err);
      alert(err.message || "Failed to initialize payment. Please try again.");
      setPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6FF] py-12 px-4 flex flex-col justify-center items-center font-sans relative">
      <Script
        id="razorpay-checkout-js"
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      {/* Background Decorative Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: "url('/assets/testibg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "400px",
          backgroundPosition: "top left",
        }}
      />

      <div className="max-w-lg w-full relative z-10">
        {/* Loading State */}
        {loading && (
          <div className="bg-white p-8 rounded-3xl shadow-xl text-center space-y-4">
            <div className="flex justify-center">
              <FaSpinner className="animate-spin text-4xl text-[#0D1D85]" />
            </div>
            <h2 className="text-xl font-bold text-[#0D1D85]">
              Loading Application Details...
            </h2>
            <p className="text-gray-500 text-sm">
              Please wait while we verify your secure payment link.
            </p>
          </div>
        )}

        {/* Error / Expired Link State */}
        {!loading && error && (
          <div className="bg-white p-8 rounded-3xl shadow-xl text-center space-y-5 border-t-4 border-red-500">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto text-2xl">
              <FaExclamationCircle />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#0D1D85]">
                {isExpired ? "Payment Link Expired" : "Invalid Payment Link"}
              </h2>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                {error}
              </p>
            </div>
            <div className="pt-2">
              <a
                href="/admission/register"
                className="inline-flex items-center gap-2 bg-[#0D1D85] text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-[#071257] transition-all shadow-md"
              >
                Go to Admission Page <FaArrowRight className="w-3 h-3" />
              </a>
            </div>
            <p className="text-xs text-gray-500">
              Need assistance? Email us at{" "}
              <a href="mailto:info@npssing.com" className="text-[#0D1D85] underline font-bold">
                info@npssing.com
              </a>
            </p>
          </div>
        )}

        {/* Already Paid State */}
        {!loading && alreadyPaid && (
          <div className="bg-white p-8 rounded-3xl shadow-xl text-center space-y-5 border-t-4 border-emerald-500">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              <FaCheckCircle />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#0D1D85]">
                Payment Already Completed!
              </h2>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                The application fee for <strong>{data?.studentName}</strong> (
                {data?.grade}) has already been successfully received.
              </p>
            </div>
            <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl text-xs font-semibold">
              Redirecting to the detailed application form in {redirectCountdown}s...
            </div>
            <div>
              <button
                type="button"
                onClick={() => router.push("/application-form")}
                className="w-full bg-[#0D1D85] hover:bg-[#071257] text-white py-3.5 px-6 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                Proceed to Application Form <FaArrowRight />
              </button>
            </div>
          </div>
        )}

        {/* Active Resume Payment Card (Primary View) */}
        {!loading && !error && !alreadyPaid && data && (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Header Banner */}
            <div className="bg-[#0D1D85] text-white p-6 sm:p-7 text-center relative">
              <span className="inline-flex items-center gap-1.5 bg-[#FFC233] text-[#0D1D85] text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                AY 2027–28
              </span>
              <h1 className="text-lg sm:text-xl font-black uppercase tracking-wide">
                National Public School Singanayakanahalli
              </h1>
              <p className="text-blue-100 text-xs sm:text-sm mt-1">
                Complete Admission Registration Payment
              </p>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Student Summary Card */}
              <div className="bg-[#F4F6FF] border border-blue-100 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#0D1D85] font-bold text-sm border-b border-blue-200 pb-2">
                  <FaGraduationCap className="text-base text-[#0D1D85]" />
                  <span>Applicant Information</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-500 block text-xs">Student Name</span>
                    <strong className="text-[#0D1D85] font-bold block text-sm sm:text-base">
                      {data.studentName}
                    </strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">Grade Applying</span>
                    <strong className="text-[#0D1D85] font-bold block text-sm sm:text-base">
                      {data.grade}
                    </strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">Parent Name</span>
                    <span className="text-gray-800 font-semibold block">
                      {data.parentName}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">Phone Number</span>
                    <span className="text-gray-800 font-semibold block">
                      +91 {data.phone}
                    </span>
                  </div>
                </div>
              </div>

              {/* Fee Box */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-900 block uppercase tracking-wider">
                    Application Fee
                  </span>
                  <span className="text-xs text-amber-800">
                    One-time admission registration fee
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-black text-[#0D1D85]">
                    ₹500
                  </span>
                  <span className="text-[10px] text-gray-500 block">INR (Inclusive)</span>
                </div>
              </div>

              {/* Security Guarantee */}
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <FaLock className="text-emerald-600" />
                <span>256-bit encrypted checkout via Razorpay</span>
              </div>

              {/* Action Button */}
              <div>
                <button
                  type="button"
                  onClick={handlePayment}
                  disabled={paying}
                  className="w-full bg-[#0D1D85] hover:bg-[#071257] text-white py-4 px-6 rounded-full font-bold text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  {paying ? (
                    <>
                      <FaSpinner className="animate-spin text-lg" />
                      <span>Opening Secure Checkout...</span>
                    </>
                  ) : (
                    <>
                      <span>Pay ₹500 & Complete Application</span>
                      <FaArrowRight className="text-sm" />
                    </>
                  )}
                </button>
              </div>

              <p className="text-center text-[11px] text-gray-400">
                By continuing, you will be directed to complete the fee payment.
                Upon success, you will be redirected to the detailed application form.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ResumePaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F6FF] flex items-center justify-center">
          <FaSpinner className="animate-spin text-4xl text-[#0D1D85]" />
        </div>
      }
    >
      <ResumePaymentContent />
    </Suspense>
  );
}
