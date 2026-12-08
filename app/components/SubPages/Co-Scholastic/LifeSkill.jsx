"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function LifeSkill() {
  const Paragraphs = [
    "The Life skills and counselling component are closely integrated with the academic programmes to ensure that the learning process are relevant and meets the needs of students in a holistic way. Students develop leadership abilities by providing practical experience in conducting life skills lessons.",
    "NPS includes a Life Skills programme as a part of the curriculum. As a part of the programme, students learn tools to manage their emotions, become more self-aware, communicate effectively and manage interpersonal relationships.",
  ];

  const images = [
    "/assets/lifeskills/lifeskill3.jpeg",
    "/assets/lifeskills/lifeskill1.jpeg",
    "/assets/lifeskills/lifeskill2.jpeg",
    
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765191342/life_skill_eywhhi.jpg",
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
            LIFE SKILLS EDUCATION
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            {Paragraphs.map((item, index) => (
              <p key={index}>{item}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
