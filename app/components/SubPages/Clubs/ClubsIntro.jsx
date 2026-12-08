"use client";
import React from "react";

export default function ClubsIntro() {
  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6">
        <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold">Clubs</h3>

        <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
          <p>
            Clubs are havens where talents, hitherto hidden, are nurtured in an
            informal atmosphere. We strive to bring out the tremendous potential
            of students through these avenues. All four clubs promote teamwork,
            personal growth, and create enduring memories of camaraderie and
            achievement throughout students school years.
          </p>
        </div>
      </div>
    </div>
  );
}
