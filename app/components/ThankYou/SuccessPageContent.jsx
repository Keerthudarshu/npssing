"use client";
import React from "react";
import { Phone, Mail, MapPin, Download, ExternalLink } from "lucide-react";

export default function SuccessPageContent() {
  // We use the standard view link because it is 100% reliable.
  // "Direct download" links often get blocked by browsers or Google.
  const googleDriveLink =
    "https://drive.google.com/file/d/1lBSw44lWxKxbEiv1TPTJT1vucL841FUb/view?usp=sharing";

  return (
    <div className="w-full relative bg-themeBg min-h-screen flex justify-center items-center px-4 py-8">
      {/* Bg image */}
      <div className="w-full h-full absolute inset-0 z-0 opacity-50">
        <img
          src="/assets/testibg.png"
          className="w-full h-full object-cover"
          alt="Background pattern"
        />
      </div>

      {/* Main Card */}
      <div className="w-full max-w-xl relative z-1 bg-themBlue flex flex-col justify-center items-center p-8 md:p-10 rounded-[2rem] text-center text-[#F0F1FA]">
        <h1 className="font-bold text-3xl md:text-4xl mb-4">Thank you!</h1>
        <p className="text-base md:text-lg mb-6">
          Your Registration form has been successfully submitted.
        </p>

        <div className="w-full h-px bg-[#F0F1FA]/30 mb-6"></div>

        <p className="text-sm md:text-base leading-relaxed mb-8 max-w-md">
          Kindly download the Application form, complete all required details,
          and submit it to the school along with the necessary supporting
          documents.
        </p>

        {/* UPDATED BUTTON:
           1. Uses target="_blank" to open in a new tab (prevents "Page not working" errors).
           2. Uses the standard sharing URL.
        */}
        <a
          href={googleDriveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 text-themBlue font-bold text-base md:text-lg bg-themeOrangeColor rounded-full mb-8 inline-flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all cursor-pointer"
        >
          <span>Download Application Form</span>
          <ExternalLink className="w-5 h-5" />
        </a>

        <div className="w-full h-px bg-[#F0F1FA]/30 mb-8"></div>

        <div className="text-left w-full max-w-sm self-center">
          <p className="text-sm md:text-base mb-4 font-medium">
            For any queries, please contact the school office:
          </p>
          <div className="space-y-3 text-sm md:text-base">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4" />
              <span>(+91) 9663931330</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4" />
              <span>Email : info@npssing.com</span>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
              <span>
                95/1, Singanayakanahalli, RTO Office Road, Yelahanka,
                Bangalore–560064
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
