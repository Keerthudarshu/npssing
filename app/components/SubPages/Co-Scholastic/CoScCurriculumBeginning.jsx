"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function CoScCurriculumBeginning() {
  const images = [
    "/assets/facility/music_1.jpg",
    "/assets/facility/music_4.jpg",
    
   
    // "/assets/facility/music1.webp",
  ];

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* --- Header --- */}
        <h2 className="text-[#0D1D85] text-4xl md:text-4xl font-bold text-center">
          Curriculum
        </h2>

        {/* --- Section 1: Early Years (Split Layout) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
            <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
              Music
            </h3>

            <p className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
              We at NPS SINGANAYAKANAHALLI have introduced music as part of our
              co-curricular activities. Learning music has many advantages. It
              helps in establishing a better connect between the teacher and
              taught. Music reduces stress and anxiety, helps children to be
              more focussed and think more clearly.
            </p>
          </div>

          {/* Right Column: Carousel */}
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
