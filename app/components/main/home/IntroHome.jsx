"use client";
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { motion } from "framer-motion";

// Placeholder images for the marquee - Replace these with your actual assets
const marqueeImages = [
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919540/img2_mqa3dd.png", // Replace with your gallery images
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919540/img8_klflt3.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919540/img9_juilwj.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919541/img1_efs0dk.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919541/img5_ku11ay.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919541/img10_pmdyra.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919542/img11_xfaehg.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919542/img12_j02fzw.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919542/img6_zgyddn.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919542/img4_illlns.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919543/img3_dxx0a8.png",
  "https://res.cloudinary.com/djwbvokes/image/upload/v1764919545/img7_t19acz.png",
];

export default function IntroHome() {
  return (
    <div className="min-h-screen bg-white pb-10 font-sans">
      {/* --- Top Super Nav --- */}
      <div className="bg-[#0D1D85] p-3 flex justify-between md:justify-start gap-4 px-4 md:px-10 text-white text-sm">
        <a
  href="tel:+919663931330"
  className="flex gap-2 items-center hover:text-gray-200 transition-colors"
>
  <FaPhoneAlt size={12} />
  <div>+91 96639 31330</div>
</a>

        {/* Border */}
        <div className="hidden md:block border-l border-white/30 h-5"></div>

        <a
  href="mailto:info@npssing.com"
  className="flex gap-2 items-center hover:text-gray-200 transition-colors"
>
  <MdOutlineEmail size={16} />
  <div>info@npssing.com</div>
</a>
      </div>

      {/* --- Nav Bar --- */}

      {/* --- Hero Section --- */}
      <div className="px-4 md:px-10 mt-4">
        <div className="relative w-full h-[600px] md:h-[85vh] rounded-[2.5rem] overflow-hidden border border-gray-200 shadow-xl">
          {/* 1. Background Image with Dark Overlay for text readability */}
          <div className="absolute inset-0">
            <img
              src="/assets/bgs/playBg.jpg"
              className="w-full h-full object-cover"
              alt="School Campus"
            />
            {/* Subtle gradient overlay to make text pop */}
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          {/* 2. Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-start text-center z-10 pb-32 pt-10">
            {/* Register Badge */}
            <div className="bg-[#0D1D85] text-white px-4 py-2 rounded-xl text-2xl mb-6 shadow-lg cursor-pointer hover:bg-[#2a2f6e] transition">
              Register Now
            </div>

            {/* Main Headline */}
            <h1 className="text-white text-xl md:text-5xl text-shadow-sm  font-bold drop-shadow-md mb-2">
              Admissions Open for
            </h1>
            <h2 className="text-white text-3xl md:text-5xl text-shadow-sm  font-semibold drop-shadow-md mb-6">
              Academic Year 2026–27
            </h2>

            {/* Yellow Info Pill */}
            <div className="bg-[#FFC629] text-black px-8 py-3 rounded-2xl flex items-center gap-4 text-lg md:text-lg font-bold shadow-lg max-w-[90%]">
              <span>Montessori</span>
              <div className="w-0.5 h-6 bg-black/80"></div>
              <span>Classes 1st to 9th & 11th</span>
            </div>
          </div>

          {/* 3. Marquee Section (Bottom) */}
          <div className="absolute bottom-25 left-0 w-full z-20 overflow-hidden">
            <motion.div
              className="flex gap-6 px-4 w-max"
              // Moves the content to the left by 50% (since we duplicated data) infinitely
              animate={{ x: "-50%" }}
              transition={{
                duration: 20, // Adjust speed: higher = slower
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {/* Render images twice to create seamless loop */}
              {[...marqueeImages, ...marqueeImages].map((img, index) => (
                <div
                  key={index}
                  className="w-[280px] h-40 md:w-[260px] md:h-[150px] rounded-2xl overflow-hidden border-4 border-white shadow-lg shrink-0"
                >
                  <img
                    src={img}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    alt={`gallery-${index}`}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
