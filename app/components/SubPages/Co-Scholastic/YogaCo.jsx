"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function YogaCo() {
  // Images for the Yoga carousel
  const images = [
    "/assets/facility/yoga_co_1.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791084812/IMG_0223.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791084269/WhatsApp_Image_2026-10-03_at_3.10.53_PM.jpg",
  ];

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            YOGA
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              Yoga aims towards a healthy mind in a healthy body. Man is a
              physical, mental and spiritual being; Yoga helps in developing the
              balance between all the three. Yoga focusses on idealizing
              concordance between mind, body, soul and when it is achieved
              everything functions brilliantly and it draws out the best of
              capabilities in all
            </p>
            <p>
              We at NPS Singanayakanahalli have introduced Yoga in the school as
              an activity. We believe there is a notion that students,
              especially at the higher classes go through conflicting emotions
              and different levels of stress and this has to be addressed. Yoga
              helps children reduce stress, cope with difficult emotions and
              calm their mind. Children who are exposed to yoga earlier in life
              better control their emotions as adults. The breathing exercises
              and simple yoga techniques help in optimum blood circulation which
              keeps the student energetic throughout the day helping them to
              concentrate better and have more mental focus. Yoga helps improve
              inner strength, patience and builds confidence in them.
            </p>
          </div>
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
  );
}
