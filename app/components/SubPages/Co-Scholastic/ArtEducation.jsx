"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function ArtEducation() {
  // Images for the Art Education carousel
  const images = [
    "https://res.cloudinary.com/deql01hyd/image/upload/v1791051407/Montessori.jpg",
    "/assets/arteducation/arteducation1.jpg",
  ];

  return (
    <div className="bg-themeBg py-8 md:py-12 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            ART EDUCATION
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              Art education refers to education in the disciplines of music,
              theatre, dance and visual arts. Art is the key component in
              improving learning throughout a student's academic journey.
            </p>
            <p>
              Studies show that the Arts develop neural systems that benefit fine
              motor skills, creativity and improves emotional balance.
            </p>
            <p>
              We also follow Art-Integration which is a cross-curricular
              pedagogical approach that utilizes various aspects and forms of art
              and culture as the basis for experiencing the learning of concepts
              across subjects. As a part of the thrust on experiential learning,
              art-integrated education is embedded in classroom transactions not
              only for creating joyful classrooms but also to strengthen the
              linkages between education and culture.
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
