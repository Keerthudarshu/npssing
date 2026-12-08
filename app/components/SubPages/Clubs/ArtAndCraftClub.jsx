"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function ArtsAndCraft() {
  const images = [
    "/assets/clubs/artandcraft/artandcraft2.jpg",
    "/assets/clubs/artandcraft/artandcraft1.jpg",
    "/assets/clubs/artandcraft/artandcraft3.jpg",
    "/assets/clubs/artandcraft/artandcraft4.jpg",
    "/assets/clubs/artandcraft/artandcraft5.jpg",
    "/assets/clubs/artandcraft/artandcraft6.jpg",
    "/assets/clubs/artandcraft/artandcraft7.jpg",
    
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195613/art_and_craft_img1_tx2ety.png",
  ];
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
            ART & CRAFT CLUB
          </h3>

          <div className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            <p className=" mb-4">
              At National Public School, Singanayakanahalli, we foster
              value-based learning through various activities, especially during
              Art Club.
            </p>
            <p className=" mb-4">
              Students from Grades VI to XI participated enthusiastically and
              transformed a variety of productive materials using waste
              materials such as newspaper to convert it into different useful
              products.
            </p>
            <div className=" md:text-[16px] ml-6">
              <ul className=" list-disc">
                <li>
                  Environmental Awareness: The activity effectively demonstrated
                  the importance of reducing waste and embracing sustainable
                  practices.
                </li>
                <li>
                  Community Engagement: The event fostered a sense of community
                  among club members through collaboration and shared
                  creativity.
                </li>
                <li>
                  Overall, the "Best Out of Waste" activity was a resounding
                  success, highlighting the potential of creative reuse and
                  inspiring participants to embrace a more sustainable
                  lifestyle.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
