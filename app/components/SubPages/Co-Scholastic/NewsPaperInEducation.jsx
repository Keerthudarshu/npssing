"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function NewsPaperInEducation() {
  const Paragraphs = [
    "Newspapers is an important educational resource. The schools that use newspapers daily promote the reading, writing and speaking skills, which are fundamental in students' academic performance.",
    "Times Newspaper in Education (Times NIE) is a novel program that helps students 'Stay Ahead' and aims at making 'Learning Fun'. It also contributes in enhancing the general knowledge and social awareness in students, this programme is lively and enlightening.",
  ];

  const images = [
    "https://res.cloudinary.com/djwbvokes/image/upload/v1765191668/newspaper_education_utrqeb.jpg",
  ];

  const MainTitle = "NEWSPAPER IN EDUCATION (NIE)";

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Text Content (Wider) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            {MainTitle}
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            {Paragraphs.map((item, index) => (
              <p key={index}>{item}</p>
            ))}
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
