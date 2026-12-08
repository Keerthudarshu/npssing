"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function DanceRoom() {
  const images = [
    "/assets/facility/dance_1.jpg",
    "/assets/facility/dance_2.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173152/dance_img1_fkm32o.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173153/dancenew_img6_qs3cgi.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173154/dancenew_img4_kikdnf.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173153/dance_img2_r3rwpg.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173155/dancenew_img1_pez5cy.jpg",
  ];

  return (
    <div
  className="bg-themeBg py-16 px-4 md:px-10 font-sans"
  id="dance"
>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            DANCE ROOM
          </h3>

          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            It is a space designed for dance instructor and students to
            practice. It features mirrors, proper flooring and excellent sound
            systems enabling students to learn different dance styles and
            express themselves through graceful movement.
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