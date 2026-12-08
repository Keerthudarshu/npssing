"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function MultipurposeAuditorium() {
  // Distribute 5 unique images across 3 carousels
  const carousel1 = [
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765173338/multipor_auditori_new7_prnsdr.jpg",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765173339/multipor_auditori_new4_nm24pr.jpg",
  ];

  const carousel2 = [
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765173338/multipor_auditori_new1_n3svts.jpg",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765173339/multipor_auditori_new5_pbdhwz.jpg",
  ];

  const carousel3 = [
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765173339/multipor_auditori_new4_nm24pr.jpg",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765173345/multipor_auditori_new3_zdnhsv.jpg",
  ];

  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans" id="auditorium">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* --- Top Section: Description Card --- */}
        <div className="bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            MULTIPURPOSE AUDITORIUM
          </h3>

          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            Our multipurpose auditorium serves as a flexible and versatile space
            for a myriad of events. It hosts school assemblies, theatrical
            performances, celebrations and gatherings, providing a platform for
            both educational and cultural activities.
          </p>
        </div>

        {/* --- Bottom Section: Three Carousels Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Carousel 1 */}
          <div className="relative h-[300px] rounded-[2rem] overflow-hidden shadow-sm group">
            <CarouselCard
              images={carousel1}
              className="w-full h-full rounded-[2rem]"
            />
          </div>

          {/* Carousel 2 */}
          <div className="relative h-[300px] rounded-[2rem] overflow-hidden shadow-sm group">
            <CarouselCard
              images={carousel2}
              className="w-full h-full rounded-[2rem]"
            />
          </div>

          {/* Carousel 3 */}
          <div className="relative h-[300px] rounded-[2rem] overflow-hidden shadow-sm group">
            <CarouselCard
              images={carousel3}
              className="w-full h-full rounded-[2rem]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
