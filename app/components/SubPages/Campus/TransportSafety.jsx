"use client";

import React from "react";
import CarouselCard from "../../CarouselCard";

export default function TransportSafety() {
  const images = [
    {
      src: "https://res.cloudinary.com/deql01hyd/image/upload/v1790529030/transp_1.jpg",
      className: "object-cover object-center",
    },
    {
      src: "/assets/transport%20&%20safety/WhatsApp%20Image%202026-10-23%20at%2011.11.22%20AM.jpeg",
      className: "object-cover object-top",
    },
  ];

  return (
    <div
      className="bg-themeBg py-16 px-4 md:px-10 font-sans"
      id="transport-safety"
    >
      <div className="max-w-7xl mx-auto">

        {/* =========================================
            PAGE HEADING
        ========================================= */}
        <div className="text-center mb-12">
          <p className="text-[#FDB913] text-sm md:text-base font-bold uppercase tracking-[0.3em] mb-2">
            CAMPUS FACILITIES
          </p>

          <h1 className="text-[#0D1D85] text-4xl md:text-5xl font-bold">
            Transport & Safety
          </h1>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>

            <span className="w-2.5 h-2.5 bg-[#0D1D85] rounded-full"></span>

            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>
          </div>
        </div>

        {/* =========================================
            CONTENT
        ========================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* LEFT: CONTENT CARD */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
            <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
              TRANSPORT & SAFETY
            </h3>

            <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
              Our school transport system is designed to provide students with
              a safe, secure, and comfortable journey every day. Each bus is
              managed by a trained and responsible driver, with a dedicated
              attendant present throughout the journey to assist and supervise
              students. Seat belts are provided for added safety, while
              GPS-enabled buses allow effective route monitoring and better
              transport management, ensuring greater peace of mind for parents.
            </p>
          </div>

          {/* RIGHT: IMAGE CAROUSEL */}
          <div className="lg:col-span-5 h-full min-h-[400px]">
            <CarouselCard
              images={images}
              className="w-full h-full rounded-[2rem] shadow-sm"
            />
          </div>

        </div>
      </div>
    </div>
  );
}