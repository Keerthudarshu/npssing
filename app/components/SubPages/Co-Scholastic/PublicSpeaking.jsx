"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function PublicSpeaking() {
  const images = [
    "/assets/Co-Scholastic/publicspeaking2.jpg",
    "/assets/Co-Scholastic/publicspeaking3.jpg",
    "/assets/Co-Scholastic/publicspeaking4.jpg",
    "/assets/Co-Scholastic/publicspeaking.jpeg",
    "/assets/Co-Scholastic/publicspeaking1.jpg",
    /*"https://res.cloudinary.com/djwbvokes/image/upload/v1765187179/public_speak_kcalaq.jpg",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765187180/public_speach_new3_qv4z8d.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765187180/public_speach_new2_weq5bf.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765187181/public_speach_new4_j6dctf.png",
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765187188/public_speach_new1_aumnaj.png",*/
  ];

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            PUBLIC SPEAKING
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              Public Speaking is essential for students from this current
              generation to become articulate speakers, well-groomed individuals,
              and to face the challenges of tomorrow. Our public speaking
              classes caters to and unravels the individual personalities of our
              students.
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