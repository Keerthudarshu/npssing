"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function SecondarySeniorYears() {
  const images = [
    "/assets/facility/secondary_1.jpg",
    "/assets/facility/secondary/PXL_20250714_024815920.jpg",
    "/assets/facility/secondary/PXL_20250714_024939929.jpg",
    "/assets/facility/secondary/PXL_20250717_024936310.PORTRAIT.jpg",
    "/assets/facility/secondary/PXL_20250717_025015430.PORTRAIT.ORIGINAL.jpg",
  ];

  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Carousel (Narrower) */}
        <div className="lg:col-span-5 h-full min-h-[400px]">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
            imageClassName="object-cover object-top"
          />
        </div>

        {/* Right Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            SECONDARY AND SENIOR YEARS
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              During these years, students become more independent learners.
              Learning goes beyond books through projects, multimedia
              presentations, group work and collaborative learning.
            </p>
            <p>
              Students of Classes 9 and 10 study English, Hindi/Kannada, General
              Science, Social Science and Mathematics.
            </p>

            <div className="mt-2">
              <p className="font-bold mb-2">
                In Grade XI, students may choose from:
              </p>

              <div className="mb-4">
                <p className="font-semibold underline">Science Stream</p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>Mathematics, Physics, Chemistry & Computer Science</li>
                  <li>Mathematics, Physics, Chemistry & Biology</li>
                  <li>Mathematics, Physics, Chemistry & Economics</li>
                  <li>Biology, Physics, Chemistry & Economics</li>
                </ol>
              </div>

              <div>
                <p className="font-semibold underline">Commerce Stream</p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>
                    Mathematics, Business Studies, Accountancy & Economics
                  </li>
                  <li>
                    Computer Science, Economics, Business Studies & Accountancy
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
