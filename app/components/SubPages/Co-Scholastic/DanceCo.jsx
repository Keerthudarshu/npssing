"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function DanceCo() {
  const images = [
    "/assets/facility/dance_1.jpg",
    "/assets/facility/dance_2.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173152/dance_img1_fkm32o.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173153/dancenew_img6_qs3cgi.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173154/dancenew_img4_kikdnf.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173153/dance_img2_r3rwpg.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765173155/dancenew_img1_pez5cy.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765188553/dance_img3_llkubm.png",
  ];

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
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
            DANCE
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              Dance education serves to stimulate conscious understanding of the
              language of movement and to develop aesthetic knowledge and skill in
              movement expression. Artistic pursuits yield thinking patterns and
              abilities that transfer to other areas of the student's life.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
