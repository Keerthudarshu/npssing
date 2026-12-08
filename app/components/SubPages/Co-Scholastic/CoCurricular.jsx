"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function CoCurricular() {
  const images = [
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189481/Co-Curricular-Pursuits6_epqjhb.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189482/Co-Curricular-Pursuits4_qr3bw6.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189481/Co-Curricular-Pursuits5_vowdhw.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189483/Co-Curricular-Pursuits7_vu36nm.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189494/Co-Curricular-Pursuits2_fx5e0y.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189501/Co-Curricular-Pursuits3_hnnjey.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189508/Co-Curricular-Pursuits1_cofhmu.png",
    
    "/assets/facility/saturday_sports_1.jpg",
    "/assets/facility/saturday_sports_2.jpg",
    "/assets/facility/saturday_sports_3.jpg",
    "/assets/facility/saturday_sports_4.jpg",
    "/assets/facility/saturday_sports_5.jpg",

  ];

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            Co-Curricular Pursuits
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              NPS Singanayakanahalli dedicates Saturdays to enriching students
              educational experiences beyond academics. Activities such as
              cricket, skating, basketball, and indoor badminton are part of the
              sports training offered, playing a pivotal role in students
              holistic development.
            </p>
            <p>
              Incorporating these activities into the Saturday schedule ensures
              students enjoy a balanced and fulfilling educational journey,
              encouraging physical, mental, and social growth.
            </p>
          </div>
        </div>

        {/* Right Column: Carousel (Narrower) */}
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
