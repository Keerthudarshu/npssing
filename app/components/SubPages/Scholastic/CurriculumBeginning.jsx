"use client";
import React from "react";
import CarouselCard from "../../CarouselCard";

export default function Curriculum() {
  const images = [
    "/assets/facility/montessori_1.jpg",
    "/assets/facility/montessori_2.jpg",
    // "/assets/facility/montessori_3.jpg",
    "/assets/facility/montessori_4.jpeg",
    "/assets/facility/montessori_5.jpeg",
    "/assets/facility/montessori_6.jpeg",
    "/assets/facility/montessori_7.jpeg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765179061/scholasticimg_2_tqam2g.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765179061/scholasticimg_1_saenio.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765179062/scholasticimg_3_jj4uhn.png",
  ];

  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* --- Header --- */}
        <h2 className="text-[#0D1D85] text-4xl md:text-4xl font-bold text-center">
          Curriculum
        </h2>

        {/* --- Section 1: Early Years (Split Layout) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
            <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
              EARLY YEARS
            </h3>

            <p className="font-bold text-[#0D1D85] text-sm md:text-[1rem]">
              Montessori and Kindergarten are offered at the early childhood
              level.
            </p>

            <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
              <h4 className="text-[#FDB913] text-xl font-bold mt-2">
                Montessori
              </h4>
              <p>
                Children begin Montessori when they are three years old and
                continue for another three years until they join Class 1.
                Montessori is a method of education founded in 1907 by Dr. Maria
                Montessori that is based on self-directed activity, hands-on
                learning and collaboration.
              </p>
              <p>
                Each Montessori environment follows the principle of mixed
                age-groups which promotes a strong sense of community through
                peer learning and interaction. The “specially prepared
                environments” allows children to move freely and choose from a
                variety of developmentally appropriate activities under the
                guidance of trained adults.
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

        {/* --- Section 2: Kindergarten (Full Width Card) --- */}
        <div className="bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6">
          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold">
            Kindergarten
          </h3>

          <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
            <p>
              Children join Kindergarten at four years of age and continue for
              two years until Class 1. It promotes holistic development
              essential for continuous success in school life in student-centred
              settings. Children have an opportunity to participate in
              activities which weave arts, crafts, stories and play together to
              explore a range of concepts in Language, Mathematics and Sciences.
            </p>
            <p>
              Kindergarten recognizes the social nature of learning and children
              are encouraged to work not only in small groups but as a whole
              class as well. Each Kindergarten class is supported by two
              teachers thereby improving the student teacher ratio.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
