"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function MiddleYears() {
  const images = [
    "/assets/facility/middle_1.jpg",
    "/assets/facility/middle_2.jpg",
    "/assets/facility/second/PXL_20250606_024307696.jpg",
    "/assets/facility/second/PXL_20250606_024923726.jpg",
    "/assets/facility/second/PXL_20250606_025015301.jpg",
  ];

  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            MIDDLE YEARS
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              Middle School students study a curriculum that is broad based with
              emphasis on the core subjects. Middle School students are ready to
              tackle deeper and more discreet subjects with an array of
              specialist teachers, including the challenge of additional
              languages.
            </p>
            <p>
              In grade III, a third language is introduced in addition to English,
              Mathematics, Computer Science, Hindi, General Science and Social
              Studies.
            </p>
            <p>
              In grade VI, General Science becomes more detailed as Physics,
              Chemistry and Biology and Social Science becomes more specialized
              as History-Civics and Geography. English, Hindi, Kannada and
              Computer Science continue to be in the programme.
            </p>
          </div>
        </div>

        {/* Right Column: Carousel (Narrower) */}
        <div className="lg:col-span-5 h-full min-h-[400px]">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
            imageClassName="object-cover object-top"
          />
        </div>

      </div>
    </div>
  );
}