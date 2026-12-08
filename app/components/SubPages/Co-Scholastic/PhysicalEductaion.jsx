"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function PhysicalEducation() {
  const images = [
    "/assets/facility/pe_1.jpg",
    "/assets/facility/pe_2.jpg",
    "/assets/facility/pe_3.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765187894/CURRICULAR_img2_qgcb9c.jpg",
  ];

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Carousel (Narrower) */}
        <div className="lg:col-span-5 h-full min-h-[400px] order-2 lg:order-1">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
          />
        </div>

        {/* Right Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full order-1 lg:order-2">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            PHYSICAL EDUCATION
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              PE is an integral part of the school programme which provides
              students with the opportunity to build physical fitness, learn
              important life skills such as discipline, persistence, teamwork and
              stress-management.
            </p>
            <p>
              The curriculum emphasizes on building students' skills which would
              enable them to participate in different kinds of sports events.
              Physical activity and fitness are known to benefit both health and
              academic performance, directly impacting the social behavior and
              over-all development. At NPS, students can choose from a wide
              variety of sports and physical activities like football,
              throw-ball, volleyball, basketball, cricket, yoga, and athletics.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}