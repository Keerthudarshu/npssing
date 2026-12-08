"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function ComputerLab() {
  const images = [
    "/assets/lab/computer_lab1.jpg",
    "/assets/lab/computerlab3.jpg",
    "/assets/lab/computer_lab_2.jpg",
    
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765014275/lab_computer4_kqgl1o.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765014279/lab_computer_b2yfpc.jpg",
  ];

  return (
    <div className="bg-themeBg py-4 md:py-6 px-4 md:px-10 font-sans scroll-mt-24" id="computer-lab">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            COMPUTER SCIENCE LAB
          </h3>
          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            The school has state of the art computer science labs with over 60 systems.
            A dedicated broadband internet connection in the lab provides
            internet access to source websites for educational materials. All
            academic and administrative work is facilitated by the computer
            centre.
          </p>
        </div>

        {/* Right Column: Carousel */}
        <div className="lg:col-span-5 h-[350px] md:h-[400px] lg:h-full min-h-[350px] md:min-h-[400px]">
          <CarouselCard
            images={images}
            className="w-full h-full rounded-[2rem] shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
