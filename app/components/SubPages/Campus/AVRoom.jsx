"use client";

import React from "react";
import CarouselCard from "../../CarouselCard";

export default function AVRoom() {
  const images = [
  "/assets/av-rooms/av-room1.jpeg",
  "/assets/av-rooms/av-room2.jpeg",
  //  "/assets/av-rooms/av-room3.jpg",
  
    // "/assets/facility/av_room_1.jpg",
    // "/assets/facility/av_room_2.jpg",
    // "/assets/facility/av_room_3.jpg",
    // "https://res.cloudinary.com/deql01hyd/image/upload/v1790528554/av1.webp",
    // "https://res.cloudinary.com/deql01hyd/image/upload/v1790528554/av2.jpg",    
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765169793/A_V_Room_new2_s4bmcc.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765169794/avroom_new2_q70wuk.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765169794/avroom_new5_rqmsyb.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765169795/A_V_Room_new1_o3fhgm.png",
  ];

  return (
    <div
      className="bg-themeBg py-16 px-4 md:px-10 font-sans"
      id="av-rooms"
    >
      <div className="max-w-7xl mx-auto">

        {/* =========================================
            PAGE HEADING
        ========================================= */}
        <div className="text-center mb-12">
          <p className="text-[#FDB913] text-sm md:text-base font-bold uppercase tracking-[0.3em] mb-2">
            CAMPUS FACILITIES
          </p>

          <h1 className="text-[#0D1D85] text-4xl md:text-5xl font-bold">
            Audio Visual Rooms
          </h1>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>

            <span className="w-2.5 h-2.5 bg-[#0D1D85] rounded-full"></span>

            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>
          </div>
        </div>

        {/* =========================================
            CONTENT
        ========================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* LEFT: IMAGE CAROUSEL */}
          <div className="lg:col-span-5 h-full min-h-[400px]">
            <CarouselCard
              images={images}
              className="w-full h-full rounded-[2rem] shadow-sm"
            />
          </div>

          {/* RIGHT: CONTENT CARD */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 h-full">
            <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
              Audio Visual Rooms
            </h3>

            <p className="text-[#0D1D85] text-sm md:text-lg leading-relaxed text-justify font-medium opacity-90">
              The audio-visual room is extensively used by the faculty and the
              students to make presentations. A research-oriented approach is
              encouraged and frequent analysis of projects help students
              orient themselves with the rapidly changing requirements of the
              world outside.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}