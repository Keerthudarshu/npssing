"use client";
import React from "react";
import CarouselCard from "../CarouselCard";

export default function LeftRender({ images, mainTitle, pargraphs }) {
  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Carousel (Narrower) */}
        {/* Using h-full to match the text column's height */}
        <div className="lg:col-span-5 h-full min-h-[400px] order-2 lg:order-1">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
          />
        </div>

        {/* Right Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full order-1 lg:order-2">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            {mainTitle}
          </h3>

          <div className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            {pargraphs?.map((item, index) => (
              <p key={index} className="mb-5">{item}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
