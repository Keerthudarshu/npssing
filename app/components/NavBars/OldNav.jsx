import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function OldNav() {
  return (
    <div className="py-5 flex justify-between items-center max-md:px-4 max-aboveIpadAir:px-8 aboveIpadAir:max-w-300 mx-auto">
    

      <div className="flex gap-3 items-center">
        <img
          src="/assets/logo/logo.png"
          className=" max-md:w-12 max-md:h-12 w-15 h-15 object-contain"
          alt="logo"
        />
        <div className="text-[#0D1D85] text-lg font-medium leading-tight uppercase">
          <div className=" max-md:text-[0.8rem] text-[1.2rem]">
            National Public School
          </div>
          <div className=" max-md:text-[0.9rem] text-[1.34rem] font-semibold mt-1">
            singanayakanahalli
          </div>
        </div>
      </div>
      <a
        href="https://wa.me/918951964837"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#009C4E]! rounded-full px-6 py-2 font-medium shadow-sm text-white flex gap-2 items-center justify-center hover:bg-[#008542] transition-colors max-md:px-2 max-md:py-2"
      >
        <img
          src="/assets/icons/whatsapp.png"
          alt="icon"
          className="w-8 h-8 object-contain"
        />
        <span className="hidden md:block">+91 89519 64837</span>
      </a>
    </div>
  );
}
