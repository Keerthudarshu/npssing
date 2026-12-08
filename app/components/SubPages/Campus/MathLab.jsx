"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function MathLab() {
  const images = [
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765016659/mathlab_img2_efvr6e.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765016659/mathlab_img1_hkwimi.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1790530748/mt_lab1.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1790530752/mt_lab2.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1790530747/mt_lab3.webp",
  ];

  return (
    <div className="bg-themeBg py-4 md:py-6 px-4 md:px-10 font-sans scroll-mt-24" id="math-lab">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            MATHEMATICS LAB
          </h3>
          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            A well-equipped Mathematics Lab provides students with the opportunity to
            have fun with numbers. It creates a challenging atmosphere for
            students to put their mathematical abilities to test and enhances
            their analytical reasoning and lateral thinking through various
            games and activities.
          </p>
        </div>

        {/* Right Column: Carousel (Narrower) */}
        <div className="lg:col-span-5 h-[350px] md:h-[400px] lg:h-full min-h-[350px] md:min-h-[400px]">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
          />
        </div>

      </div>
    </div>
  );
}