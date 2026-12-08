"use client";

import React from "react";
import CarouselCard from "../../CarouselCard";

export default function ScienceLab() {
  // =========================================================
  // 1. CHEMISTRY IMAGES
  // =========================================================

  const chemImages = [
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765016026/chemi_lab1_tcdrri.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765016028/chemi_lab3_o0tycq.jpg",
    "/assets/facility/sl2.webp",
    "/assets/facility/sl3.webp",
    "/assets/chemistry/chemistry1.jpg",
    "/assets/facility/sl6.webp",
  ];

  // =========================================================
  // 2. PHYSICS IMAGES
  // =========================================================

  const phyImages = [
    "/assets/physics/physics1.jpg",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1790530201/lab_1.avif",
    "https://res.cloudinary.com/deql01hyd/image/upload/v1790530201/lab_2.webp",
  ];

  // =========================================================
  // 3. BIOLOGY IMAGES
  // =========================================================

  const bioImages = [
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765016024/biology_lab1_un1qs1.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765016025/biology_lab3_y6pqab.jpg",
    "/assets/facility/sl1.webp",
    "/assets/facility/sl4.webp",
    "/assets/facility/sl7.webp",
    "/assets/biology/biology1.jpg",
    "/assets/biology/biology2.jpg",
    "/assets/biology/biology3.jpg",
    // "public/assets/facility/sl8.webp",
  ];

  return (
    <div
      className="bg-themeBg py-4 md:py-6 px-4 md:px-10 font-sans scroll-mt-24"
      id="science-lab"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">

        {/* =====================================================
            TOP SECTION: DESCRIPTION CARD
        ===================================================== */}

        <div className="bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6">

          {/* TITLE */}

          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            SCIENCE LAB
          </h3>

          {/* DESCRIPTION */}

          <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
            The school has a well-equipped and well stocked Physics, Chemistry
            and Biology lab where specimens, models, picture-charts and
            educational CDs are used as effective tools to teach science. It is
            fully equipped to meet the curriculum requirements for practical
            work in Physics, Chemistry and Biology which includes demonstration,
            experimentation and hand on activities.
          </p>

        </div>


        {/* =====================================================
            LAB NAMES + IMAGES
        ===================================================== */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* =================================================
              CHEMISTRY LAB
          ================================================= */}

          <div className="flex flex-col gap-3">

            {/* BUTTON */}

            <div
              className="
                group
                relative
                bg-white
                border border-[#dfe4f2]
                rounded-xl
                px-5
                py-3
                text-center
                shadow-sm
                overflow-hidden
                transition-all
                duration-300
                ease-out
                hover:bg-[#edf2ff]
                hover:border-[#c8d3f5]
                hover:shadow-[0_8px_20px_rgba(13,29,133,0.10)]
                hover:-translate-y-1
              "
            >

              {/* GOLD ACCENT */}

              <span
                className="
                  absolute
                  left-0
                  top-0
                  bottom-0
                  w-1
                  bg-[#FDB913]
                  rounded-r-full
                  transition-all
                  duration-300
                  group-hover:w-1.5
                "
              />

              <span
                className="
                  text-[#0D1D85]
                  text-base
                  md:text-lg
                  font-bold
                  transition-colors
                  duration-300
                  group-hover:text-[#0D1D85]
                "
              >
                Chemistry Lab
              </span>

            </div>


            {/* IMAGE */}

            <div
              className="
                relative
                h-[300px]
                rounded-[2rem]
                overflow-hidden
                shadow-sm
              "
            >
              <CarouselCard
                images={chemImages}
                className="w-full h-full rounded-[2rem]"
              />
            </div>

          </div>


          {/* =================================================
              PHYSICS LAB
          ================================================= */}

          <div className="flex flex-col gap-3">

            {/* BUTTON */}

            <div
              className="
                group
                relative
                bg-white
                border border-[#dfe4f2]
                rounded-xl
                px-5
                py-3
                text-center
                shadow-sm
                overflow-hidden
                transition-all
                duration-300
                ease-out
                hover:bg-[#edf2ff]
                hover:border-[#c8d3f5]
                hover:shadow-[0_8px_20px_rgba(13,29,133,0.10)]
                hover:-translate-y-1
              "
            >

              {/* GOLD ACCENT */}

              <span
                className="
                  absolute
                  left-0
                  top-0
                  bottom-0
                  w-1
                  bg-[#FDB913]
                  rounded-r-full
                  transition-all
                  duration-300
                  group-hover:w-1.5
                "
              />

              <span
                className="
                  text-[#0D1D85]
                  text-base
                  md:text-lg
                  font-bold
                "
              >
                Physics Lab
              </span>

            </div>


            {/* IMAGE */}

            <div
              className="
                relative
                h-[300px]
                rounded-[2rem]
                overflow-hidden
                shadow-sm
              "
            >
              <CarouselCard
                images={phyImages}
                className="w-full h-full rounded-[2rem]"
              />
            </div>

          </div>


          {/* =================================================
              BIOLOGY LAB
          ================================================= */}

          <div className="flex flex-col gap-3">

            {/* BUTTON */}

            <div
              className="
                group
                relative
                bg-white
                border border-[#dfe4f2]
                rounded-xl
                px-5
                py-3
                text-center
                shadow-sm
                overflow-hidden
                transition-all
                duration-300
                ease-out
                hover:bg-[#edf2ff]
                hover:border-[#c8d3f5]
                hover:shadow-[0_8px_20px_rgba(13,29,133,0.10)]
                hover:-translate-y-1
              "
            >

              {/* GOLD ACCENT */}

              <span
                className="
                  absolute
                  left-0
                  top-0
                  bottom-0
                  w-1
                  bg-[#FDB913]
                  rounded-r-full
                  transition-all
                  duration-300
                  group-hover:w-1.5
                "
              />

              <span
                className="
                  text-[#0D1D85]
                  text-base
                  md:text-lg
                  font-bold
                "
              >
                Biology Lab
              </span>

            </div>


            {/* IMAGE */}

            <div
              className="
                relative
                h-[300px]
                rounded-[2rem]
                overflow-hidden
                shadow-sm
              "
            >
              <CarouselCard
                images={bioImages}
                className="w-full h-full rounded-[2rem]"
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}