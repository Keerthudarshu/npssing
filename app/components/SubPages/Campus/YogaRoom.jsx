"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function YogaRoom() {
  const images = [
    "/assets/facility/yoga_1.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765170646/yogaimg_6_rcikyl.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765170646/yogaimg_4_zvfkj5.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765170647/yoganew_img1_l1qkm6.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765170646/yoganew_img2_hjf3gs.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765170648/yogaimg_3_ihnaca.jpg",
  ];

  return (
    <div
      className="bg-themeBg py-16 px-4 md:px-10 font-sans"
      id="yoga"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* --- Top Section: Description Card --- */}
        <div className="bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            YOGA ROOM
          </h3>

          {/* Using the requested class name for typography */}
          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            The yoga room is thoughtfully designed to promote physical and
            mental-wellbeing. It offers a serene atmosphere for yoga and
            meditation helping students to reduce stress and improve
            concentration.
          </p>
        </div>

        {/* --- Bottom Section: Image Display --- */}
        <div className="relative h-[340px] md:h-[450px] rounded-[2rem] overflow-hidden shadow-sm group">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem]"
          />
        </div>
      </div>
    </div>
  );
}
