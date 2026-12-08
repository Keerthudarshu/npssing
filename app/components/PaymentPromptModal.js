"use client";
import React, { useState, useRef } from "react";
import Script from "next/script";
import { FaTimes, FaCheckCircle, FaArrowRight } from "react-icons/fa";

export default function PaymentPromptModal({ isOpen, onClose, formData }) {
  const [loading, setLoading] = useState(false);
  const isSubmittingRef = useRef(false);
  const promptKeyRef = useRef(null);

  const getPromptKey = () => {
    if (!promptKeyRef.current) {
      promptKeyRef.current = `prompt_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    }
    return promptKeyRef.current;
  };

  if (!isOpen) return null;

  const handlePayment = async () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setLoading(true);

    try {
      // 1. Save Initial "Pending" Lead to Airtable Registration table
      let tempRecordId = "";
      try {
        const initRes = await fetch("/api/register/initiate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentName: formData.childName || formData.name,
            parentName: formData.name,
            studentDob: formData.childDob || formData.dob || "N/A",
            phone: formData.phone || formData.mobile,
            email: formData.email,
            grade: formData.grade,
            idempotencyKey: getPromptKey(),
          }),
        });

        if (initRes.ok) {
          const initData = await initRes.json();
          tempRecordId = initData.recordId;
        }
      } catch (initErr) {
        console.warn("Could not pre-initiate lead, proceeding with direct payment:", initErr);
      }

      // 2. Create Razorpay Order linked to this lead
      const orderRes = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recordId: tempRecordId,
          studentName: formData.childName || formData.name,
          parentName: formData.name,
          studentDob: formData.childDob || formData.dob || "N/A",
          phone: formData.phone || formData.mobile,
          email: formData.email,
          grade: formData.grade,
          source: "Enquiry Prompt Modal",
        }),
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) throw new Error(orderData?.error || "Order creation failed");

      if (typeof window === "undefined" || typeof window.Razorpay !== "function") {
        throw new Error("Payment gateway is still loading. Please try again in a moment.");
      }

      // 3. Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "NPS Singanayakanahalli",
        description: "Admission Application Fee",
        order_id: orderData.id,

        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone || formData.mobile,
        },
        theme: { color: "#0D1D85" },

        handler: async function (response) {
          await handleSuccess(response, tempRecordId);
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
            isSubmittingRef.current = false;
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      alert("Payment initialization failed");
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  const handleSuccess = async (paymentResponse, recordId) => {
    try {
      const payload = {
        studentName: formData.childName || formData.name,
        parentName: formData.name,
        studentDob: formData.childDob || formData.dob || "N/A",
        phone: formData.phone || formData.mobile,
        email: formData.email,
        grade: formData.grade,
        recordId: recordId,
        paymentId: paymentResponse.razorpay_payment_id,
        orderId: paymentResponse.razorpay_order_id,
        signature: paymentResponse.razorpay_signature,
      };

      // If we have a recordId, update existing lead via PATCH (/api/register)
      // Otherwise, fall back to /api/register/direct-paid
      const targetApi = recordId ? "/api/register" : "/api/register/direct-paid";

      await fetch(targetApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // Redirect immediately to application form with payment references
      const appUrl = `/application-form?recordId=${encodeURIComponent(recordId || "")}&paymentId=${encodeURIComponent(paymentResponse.razorpay_payment_id || "")}`;
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem(
            "nps_application_auth",
            JSON.stringify({
              recordId: recordId || "",
              paymentId: paymentResponse.razorpay_payment_id || "",
            })
          );
        } catch (e) {}
      }
      window.location.href = appUrl;
    } catch (error) {
      console.error(error);
      const appUrl = `/application-form?recordId=${encodeURIComponent(recordId || "")}&paymentId=${encodeURIComponent(paymentResponse?.razorpay_payment_id || "")}`;
      window.location.href = appUrl;
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Script ensures Razorpay loads even if not on main page */}
      <Script
        id="razorpay-checkout-js"
        src="https://checkout.razorpay.com/v1/checkout.js"
      />

      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl flex flex-col gap-4 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
        >
          <FaTimes size={20} />
        </button>

        <div className="flex justify-center mb-2">
          <div className="bg-green-100 p-4 rounded-full text-green-600">
            <FaCheckCircle size={40} />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-[#0D1D85]">
          Enquiry Sent!
          <p>Thank you for Reaching out to us.</p>
        </h3>
        <p className="text-gray-600">
           <strong>Soon our NPS team will get in touch with you.</strong>
        </p>
        <p className="text-gray-600">
          Would you like to proceed directly to the <strong>Admission Application</strong>?
        </p>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 my-2">
            <p className="text-sm text-[#0D1D85] font-semibold">Application Fee: ₹500</p>
        </div>

        <div className="flex flex-col gap-3 mt-2">
          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-[#0D1D85] hover:bg-[#071257] text-white py-3 rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all flex justify-center items-center gap-2 cursor-pointer"
          >
            {loading ? "Processing..." : "Pay & Apply Now"} <FaArrowRight />
          </button>
          
          <button
            onClick={onClose}
            className=" text-sm hover:underline text-[#0D1D85] cursor-pointer"
          >
            No, Thanks
          </button>
        </div>
      </div>
    </div>
  );
}