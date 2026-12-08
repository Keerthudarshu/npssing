"use client";

import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function AdmissionProcess() {
  const RenderData = [
    {
      img: "/assets/intro/img4.png",
      title: "1. Registration",
      step: "1",
      text: (
        <div className="flex flex-col items-center md:items-end gap-4">
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            Fill out the contact form with your name, phone, email, and the
            grade you're seeking admission for. The academic team will reach
            out to you shortly after.
          </p>

          <Link
            href="/#getus"
            className="group flex w-fit items-center justify-end gap-3 rounded-full bg-[#0D1D85] pl-6 pr-2 py-2 text-white transition-all hover:bg-opacity-90 shadow-md"
          >
            <span className="text-sm font-medium">
              Go to Contact Form
            </span>

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-all group-hover:bg-white/30">
              <ArrowRight2 size={16} color="white" />
            </div>
          </Link>
        </div>
      ),
    },

    {
      img: "/assets/intro/img2.png",
      title: "2. Application",
      step: "2",
      text: "The application form costs Rs. 500 and can be accessed online or purchased offline from the office.",
    },

    {
      img: "/assets/intro/img9.png",
      title: "3. Student Assessment",
      step: "3",
      text: "An age-appropriate Student Proficiency Assessment will be conducted at the campus.",
    },

    {
      img: "/assets/intro/img10.png",
      title: "4. Parent Interaction",
      step: "4",
      text: "A parent interaction will be scheduled with the academic team once the student clears the assessment.",
    },

    {
      img: "/assets/intro/img5.png",
      title: "5. Confirmation of Admission",
      step: "5",
      text: "Post interaction an admission letter will be sent. The parents should block the seat within 7 days.",
    },
  ];

  return (
    <div
      className="relative w-full overflow-hidden bg-white pb-24"
      id="admissionProcess"
    >
      {/* 1. Continuous Central Vertical Yellow Strip with Illustrations and Arrows */}
      <div
        className="absolute left-1/2 top-0 z-0 hidden h-full w-56 md:w-60 lg:w-64 -translate-x-1/2 bg-[#FFC20E] md:block"
        style={{
          backgroundImage: "url(/assets/bgs/stepsBg.png)",
          backgroundRepeat: "repeat-y",
          backgroundPosition: "center top",
          backgroundSize: "cover",
        }}
      >
        <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/school.png')] opacity-20"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-16">

        {/* 2. "Admission Process" Heading at the Top of the Yellow Strip */}
        <div className="relative mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0D1D85] leading-tight tracking-tight">
            Admission
            <br />
            Process
          </h2>
        </div>

        {/* 4. All Five Steps Arranged Around the Central Strip */}
        <div className="flex flex-col gap-12 md:gap-6 lg:gap-8">

          {RenderData.map((item, index) => {
            // Layout Pattern:
            // Step 1 (index 0): Text LEFT, Image RIGHT
            // Step 2 (index 1): Image LEFT, Text RIGHT
            // Step 3 (index 2): Text LEFT, Image RIGHT
            // Step 4 (index 3): Image LEFT, Text RIGHT
            // Step 5 (index 4): Text LEFT, Image RIGHT
            const isTextLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className="relative grid grid-cols-1 items-center md:grid-cols-2 md:min-h-[280px] lg:min-h-[300px] py-2 md:py-4 gap-6 md:gap-0"
              >

                {/* LEFT SIDE (Desktop Left: Text for Steps 1, 3, 5; Image for Steps 2, 4) */}
                <div
                  className={`w-full flex justify-center ${
                    isTextLeft
                      ? "order-1 md:order-1 md:justify-end text-center md:text-right md:pr-8 lg:pr-10"
                      : "order-2 md:order-1 md:justify-end md:pr-8 lg:pr-10"
                  }`}
                >
                  {isTextLeft ? (
                    /* 6. Dark navy blue heading and readable description (Left) */
                    <div className="w-full max-w-[420px] lg:max-w-[440px] text-center md:text-right">
                      <h3 className="mb-3 text-2xl lg:text-3xl font-bold text-[#0D1D85]">
                        {item.title}
                      </h3>

                      <div className="text-sm md:text-base text-gray-700 leading-relaxed">
                        {typeof item.text === "string" ? (
                          <p>{item.text}</p>
                        ) : (
                          item.text
                        )}
                      </div>
                    </div>
                  ) : (
                    /* 5. Large rectangular image with rounded corners and white border (Left) */
                    <div className="relative aspect-[10/6] w-full max-w-[450px] lg:max-w-[480px] overflow-hidden rounded-2xl border-4 border-white shadow-xl">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  )}
                </div>

                {/* RIGHT SIDE (Desktop Right: Image for Steps 1, 3, 5; Text for Steps 2, 4) */}
                <div
                  className={`w-full flex justify-center ${
                    isTextLeft
                      ? "order-2 md:order-2 md:justify-start md:pl-8 lg:pl-10"
                      : "order-1 md:order-2 md:justify-start text-center md:text-left md:pl-8 lg:pl-10"
                  }`}
                >
                  {isTextLeft ? (
                    /* 5. Large rectangular image with rounded corners and white border (Right) */
                    <div className="relative aspect-[10/6] w-full max-w-[450px] lg:max-w-[480px] overflow-hidden rounded-2xl border-4 border-white shadow-xl">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ) : (
                    /* 6. Dark navy blue heading and readable description (Right) */
                    <div className="w-full max-w-[420px] lg:max-w-[440px] text-center md:text-left">
                      <h3 className="mb-3 text-2xl lg:text-3xl font-bold text-[#0D1D85]">
                        {item.title}
                      </h3>

                      <div className="text-sm md:text-base text-gray-700 leading-relaxed">
                        {typeof item.text === "string" ? (
                          <p>{item.text}</p>
                        ) : (
                          item.text
                        )}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
