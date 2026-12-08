"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function MusicRoom() {
  const images = [
   "/assets/facility/music1.webp",
  ];

  return (
    <div
  className="bg-themeBg py-16 px-4 md:px-10 font-sans"
  id="music"
>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            MUSIC ROOM
          </h3>

          {/* Using the requested class name for typography */}
          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            It is equipped with musical instruments and resources. The students
            can explore their musical talents, learn to play instruments and
            engage in group practices.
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