"use client";

import React from "react";
import {
  FaEye,
  FaBullseye,
  FaHandHoldingHeart,
} from "react-icons/fa";

export default function MissionVision() {
  return (
    <div className="bg-themeBg min-h-screen">

      {/* =========================================
          HEADER
      ========================================== */}
      <div className="bg-themeOrangeColor relative py-8">

        {/* Background Pattern */}
        <div
          className="absolute inset-0 z-0 opacity-80"
          style={{
            backgroundImage: "url('/assets/testibg.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "400px",
            backgroundPosition: "top left",
          }}
        />

        <h2 className="text-[#0D1D85] text-3xl md:text-4xl underline underline-offset-8 decoration-2 z-10 relative font-bold text-center">
          Mission & Vision
        </h2>
      </div>


      {/* =========================================
          CONTENT SECTION
      ========================================== */}
      <div className="py-16 px-4 md:px-10 font-sans max-w-7xl mx-auto">

        {/* =========================================
            MOTTO - FIRST ROW / FULL WIDTH
        ========================================== */}
        <div className="mb-8">

          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm text-[#0D1D85] flex flex-col items-center text-center gap-5">

            {/* Motto Icon */}
            <div className="bg-[#FDB913] text-white p-4 rounded-full text-3xl md:text-4xl shadow-sm">
              <FaHandHoldingHeart />
            </div>

            {/* Motto Title */}
            <h3 className="text-3xl font-bold">
              Motto
            </h3>

            {/* Motto Text */}
            <p className="text-lg md:text-xl font-medium">
              Reach Out, Reach High, Reach Beyond.
            </p>

          </div>

        </div>


        {/* =========================================
            MISSION + VISION
        ========================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* =========================================
              MISSION - LEFT
          ========================================== */}
          <div className="bg-[#E6EBF9] rounded-[2rem] p-8 md:p-12 shadow-sm text-[#0D1D85] flex flex-col items-start gap-6">

            {/* Mission Icon */}
            <div className="bg-[#FDB913] text-white p-4 rounded-full text-3xl md:text-4xl shadow-sm">
              <FaBullseye />
            </div>

            {/* Mission Title */}
            <h3 className="text-3xl font-bold">
              Mission
            </h3>

            {/* Mission Content */}
            <p className="text-sm md:text-[15px] leading-relaxed text-justify">
              Is to create a community of 21st century learners through a
              scientifically planned curriculum and assessment system that
              provides an environment which nurtures excellence, holistic
              growth, inculcates a spirit of social responsibility and thus
              prepares students to become productive and accountable citizens
              by developing lifelong learning skills.
            </p>

          </div>


          {/* =========================================
              VISION - RIGHT
          ========================================== */}
          <div className="bg-[#F9EBC8] rounded-[2rem] p-8 md:p-12 shadow-sm text-[#0D1D85] flex flex-col items-start gap-6">

            {/* Vision Icon */}
            <div className="bg-[#FDB913] text-white p-4 rounded-full text-3xl md:text-4xl shadow-sm">
              <FaEye />
            </div>

            {/* Vision Title */}
            <h3 className="text-3xl font-bold">
              Vision
            </h3>

            {/* Vision Content */}
            <p className="text-sm md:text-[15px] leading-relaxed text-justify">
              We are committed to providing a positive, safe and supportive
              environment in which the needs of our diverse learners are met
              through a variety of learning opportunities inclusive of
              technology and updated instructional methods. We also want to
              develop independent learners who have a clear vision of their
              future and who demonstrate perseverance, courage and
              professionalism in the face of adversity.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}