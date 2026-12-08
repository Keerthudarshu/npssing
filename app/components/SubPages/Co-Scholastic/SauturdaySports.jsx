"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function SaturdaySports() {
  const images = [
    "/assets/Co-Scholastic/Co-Curricular Pursuits-football.jpeg",
   
    "/assets/facility/saturday_sports_3.jpg" ,
     "assets/Co-Scholastic/Co-Curricular Pursuits-football1.jpeg"
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189707/sports_img1_ma7qn6.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189707/Saturday_Sports2_fz75o9.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189707/Saturday_Sports1_ve71px.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765189709/sports_img2_tw73js.jpg",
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
            Saturday Sports
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              Every Saturday, students come together for fun, fitness, and
              friendly competition. Saturday Sport helps them stay active, learn
              teamwork, and build confidence beyond the classroom.
            </p>
            <p>
              Our Saturday Sport program encourages physical fitness, teamwork,
              and skill development. Through structured activities and guided
              coaching, students build resilience and a healthy sporting spirit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
