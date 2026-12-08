"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowRight2 } from "iconsax-react";
import PublicationsCard from "./PublicationsCard";
import { CarouselCustom } from "./Carousel";
import { Carousel } from "antd";
import HighAchievers from "../Achievement";

export default function Publications() {
  const testimonials = [
    // --- From First Image ---
    {
      name: "Mrs. Neetu",
      parentOf: "Parent of Sudeeksha",
      grade: "Grade VII",
      message:
        "Excellent display of Karnataka Culture and the kids are too good in explaining the various miniature forms of monuments displayed in the class. I was amazed! Keep it up students and teachers of NPS Singanayakanahalli!",
    },
    {
      name: "Mrs. Rinu Harsha",
      parentOf: "Parent of Aakash",
      grade: "Grade VII",
      message:
        "Amidst various academic programmes, students have made beautiful models and be explained each and every aspect beautifully. Thanks for encouraging our children NPS Team.",
    },
    {
      name: "Mrs. Poonam D S",
      parentOf: "Parent of Pranav Kiran",
      grade: "Grade IV",
      message:
        "Beautiful and Unforgettable experience provided by the students of Grade IV students at the Carnival. Amazing initiative by NPS team.",
    },

    // --- From Second Image ---
    {
      name: "Mr. Shakeeb Ahmad",
      parentOf: "Parent of Maryam",
      grade: "Grade I B",
      message:
        "The Wonder and Wizards Carnival at NPS Singanayakanahalli was a truly magical experience! The event was brilliantly organized, with a perfect blend of creativity, fun, and learning…Kudos to the organizers!",
    },
    {
      name: "Mr. Kivan",
      parentOf: "Parent of Kripa",
      grade: "Grade I A",
      message:
        "A heartfelt thanks to the staff of NPS, Singanayakanahalli for preparing our children for the Wonder and Wizards Carnival. Each student stood out in their fairy tale character. Commendable hard work by the students and the teachers.",
    },
    {
      name: "Mr. Ravi Verma",
      parentOf: "Parent of Sarav Verma",
      grade: "Grade I A",
      message:
        "Best wishes to all the teachers and students of NPS, Singanayakanahalli. All the students were given good practice and they performed well!",
    },
  ];

  const slideRef = useRef();

  const handlePrev = () => {
    slideRef.current.prev();
  };

  const handleNext = () => {
    slideRef.current.next();
  };
  return (
    <div
      className=" bg-themeBg w-full  py-16 max-md:pb-0 max-aboveIpad:px- relative z-5 border- border-red-700 max-md:px-4"
      id="testimonials"
    >
      {/* --- Background Pattern --- */}
      <div
        className="absolute inset-0 z-1" // Reduced opacity for subtle effect
        style={{
          backgroundImage: "url('/assets/testibg.png')",
          backgroundRepeat: "repeat", // Enables tiling
          backgroundSize: "400px", // Adjust this value to make the doodles bigger/smaller
          backgroundPosition: "top left",
        }}
      />
      {/* For Mobiles  */}
      <div className="md:hidden w-full aboveIpadAir:max-w-280 aboveIpad:max-w-312 flex justify-between items-center border- border-pink-700 mx-auto mb-10 z-10 relative ">
        <div className=" text-themBlue text-xl font-semibold md:text-2xl border-b- border-[#9A948D]  text-center">
          Testimonials
        </div>

        {/* Arrows */}
        <div className=" flex justify-center items-center gap-5 border- w-fit">
          <div
            className=" p-2 rounded-full bg-[#f4d6a5] cursor-pointer"
            onClick={handlePrev}
          >
            <ArrowLeft size={20} color="#e2981f" />
          </div>
          <div
            className=" p-2 rounded-full bg-[#f4d6a5] cursor-pointer"
            onClick={handleNext}
          >
            <ArrowRight size={20} color="#e2981f" />
          </div>
        </div>
      </div>

      <div className=" md:hidden">
        <Carousel
          ref={slideRef}
          // beforeChange={onChange}
          dots={false}
          className=" border- rounded-2xl border-white  flex! gap-7!  max-w-92 justify-center items-center mx-auto pb-[1.4rem] z-10"
          slidesToShow={1}
          infinite={true}
          autoplay={true}
          rootClassName="!flex"
        >
          {testimonials?.map(({ name, parentOf, grade, message }) => (
            <PublicationsCard
              key={name}
              name={name}
              parentOf={parentOf}
              grade={grade}
              message={message}
            />
          ))}
        </Carousel>
      </div>

      <CarouselCustom showDefaultButton={false} gap={2}>
        {testimonials?.map(({ name, parentOf, grade, message }) => (
          <PublicationsCard
            key={name}
            name={name}
            parentOf={parentOf}
            grade={grade}
            message={message}
          />
        ))}
      </CarouselCustom>

      {/* Achievemnet Section  */}
      <HighAchievers />
    </div>
  );
}
