"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function Amphitheatre() {
  constges = [
    
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765170159/AMPHITHEATRE_newimg2_znnhot.jpg",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765170159/Amphitheatre_img2_kcqaj8.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765170160/Amphitheatre_img_bp2mcg.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765170160/AMPHITHEATRE_newimg4_bi5hvu.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765170159/Amphitheatre_img3_y2rknj.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765170159/AMPHITHEATRE_newimg5_hnryjt.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765170163/AMPHITHEATRE_newimg3_rnyoad.jpg",
  ];

  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans" id="amphitheatre">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            AMPHITHEATRE
          </h3>

          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            NPS Singanayakanahalli boasts of an impressive Amphitheatre with a
            seating capacity of 600, providing an open-air venue for a variety
            of activities such as assemblies, performances, and outdoor classes.
          </p>
        </div>

        {/* Right Column: Carousel (Narrower) */}
        {/* Using h-full to match the text column's height */}
        <div className="lg:col-span-5 h-full min-h-[400px]">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
