"use client";

import React from "react";
import CarouselCard from "../../CarouselCard";

export default function Classrooms() {
  const carousel1 = [
    "https://res.cloudinary.com/xkebshvz/image/upload/v1792733226/WhatsApp_Image_2026-10-23_at_10.56.37_AM.jpg",
   "https://res.cloudinary.com/deql01hyd/image/upload/v1791051403/Montessori_1.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791051404/Montessori_2.jpg",
  ];

  const carousel2 = [
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791051398/Middle_1.jpg",
    "/assets/classroom/classroom2.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791051394/Middle_2.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1790530752/mt_lab2.jpg"
  ];

  const carousel3 = [
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791051401/Primary_1.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791051429/Primary_2.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791051435/Secondary_1.jpg",
    "/assets/classroom/classroom1.jpg"
  ];

  return (
    <div
      className="bg-themeBg py-16 px-4 md:px-10 font-sans"
      id="classrooms"
    >
      <div className="max-w-7xl mx-auto">

        {/* PAGE HEADING */}
        <div className="text-center mb-12">
          <p className="text-[#FDB913] text-sm md:text-base font-bold uppercase tracking-[0.3em] mb-2">
            CAMPUS FACILITIES
          </p>

          <h1 className="text-[#0D1D85] text-4xl md:text-5xl font-bold">
            Classrooms
          </h1>

          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>

            <span className="w-2.5 h-2.5 bg-[#0D1D85] rounded-full"></span>

            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="bg-white rounded-[2rem] shadow-sm p-8 md:p-12 mb-8">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase mb-6">
            CLASS ROOMS
          </h3>

          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            Our classrooms are thoughtfully designed to foster a conducive
            learning atmosphere. They are equipped with modern technology,
            including interactive panels, white boards, enabling dynamic and
            engaging teaching methods. Each classroom comes with a CCTV
            surveillance, to ensure the safety of each child.
          </p>
        </div>

        {/* 3 CAROUSELS HORIZONTALLY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* CAROUSEL 1 */}
          <div className="bg-white rounded-[2rem] shadow-sm p-3 overflow-hidden">
            <CarouselCard
              images={carousel1}
              className="w-full h-[280px] md:h-[320px] lg:h-[360px] rounded-[1.5rem]"
            />
          </div>

          {/* CAROUSEL 2 */}
          <div className="bg-white rounded-[2rem] shadow-sm p-3 overflow-hidden">
            <CarouselCard
              images={carousel2}
              className="w-full h-[280px] md:h-[320px] lg:h-[360px] rounded-[1.5rem]"
            />
          </div>

          {/* CAROUSEL 3 */}
          <div className="bg-white rounded-[2rem] shadow-sm p-3 overflow-hidden">
            <CarouselCard
              images={carousel3}
              className="w-full h-[280px] md:h-[320px] lg:h-[360px] rounded-[1.5rem]"
            />
          </div>

        </div>

      </div>
    </div>
  );
}