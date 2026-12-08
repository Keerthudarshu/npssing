"use client";

import React from "react";
import CarouselCard from "../../CarouselCard";

export default function MediaCenter() {
  const images = [
    "/assets/facility/library1.jpg",
    "/assets/LIB/DSC07002.jpg",
    "/assets/facility/library4.jpg",
    "/assets/LIB/DSC07004.jpg",
    "/assets/facility/library2.jpg",
  ];

  return (
    <div
      className="bg-themeBg py-16 px-4 md:px-10 font-sans"
      id="library"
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
            Library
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
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* LEFT: IMAGE CAROUSEL */}
          <div className="lg:col-span-5 h-full min-h-[400px]">
            <CarouselCard
              images={images}
              className="w-full h-full rounded-[2rem] shadow-sm"
            />
          </div>

          {/* RIGHT: CONTENT CARD */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
            <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
              LIBRARY
            </h3>

            <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
              The library at NPS Singanayakanahalli is an integral part of the school’s learning environment, designed to nurture curiosity, knowledge, and a lifelong passion for reading. With a carefully curated collection of books, reference materials, and educational resources, the library enables students to broaden their perspectives and explore subjects beyond the classroom.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}