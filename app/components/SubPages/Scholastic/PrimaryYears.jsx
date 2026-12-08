"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function PrimaryYears() {
  const images = [
    "/assets/facility/primary_1.jpg",
    "/assets/facility/primary_2.jpg",
    "/assets/facility/primary/IMG-20250801-WA0005.jpg",
    "/assets/facility/primary/PXL_20260123_025718419.jpg",
    "/assets/facility/primary/WhatsApp%20Image%202026-10-22%20at%202.59.34%20PM%20(1).jpeg",
  ];

  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Carousel (Narrower) */}
        {/* Using h-full to match the text column's height */}
        <div className="lg:col-span-5 h-full min-h-[400px]">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
          />
        </div>

        {/* Right Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            PRIMARY YEARS
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              NPS offers an integrated, interdisciplinary curriculum for Primary
              school. Our academically rigorous curriculum is integrated with
              creative arts and presented imaginatively to engage the students
              physically, cognitively and emotionally.
            </p>
            <p>
              It is our constant endeavour to facilitate and provide a
              productive learning process through activity-oriented lessons,
              hands-on work and extensive co-curricular activities. As students
              move through the Primary School, we begin to introduce them
              progressively to the world of integrated knowledge, while
              particularly strengthening their aptitude in the core studies of
              English, Mathematics, General Science and Social Science.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
