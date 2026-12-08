"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/navigation"; // Import useRouter
import PaymentPromptModal from "./PaymentPromptModal";
import { Megaphone } from "lucide-react";

const MotionImage = motion.create(Image);

export default function Intro({ title, NavNum = 1 }) {
  const [showPayModal, setShowPayModal] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter(); // Initialize router
  //Test change again

  // 1. Define the full list of images
  const allImages = [
    "/assets/introCarousels/img9.webp",
    "/assets/introCarousels/img3.webp",
    "/assets/introCarousels/img4.webp",
    "/assets/introCarousels/img5.webp",
    "/assets/introCarousels/img6.webp",
    "/assets/introCarousels/img10.webp",
    "/assets/introCarousels/img11.webp",
    "/assets/introCarousels/img14.webp",
    "/assets/introCarousels/img15.webp",
    "/assets/introCarousels/img17.webp",
    "/assets/introCarousels/img18.webp",
    "/assets/introCarousels/img19.webp",
    "/assets/introCarousels/img20.webp",
    "/assets/school/school1.jpg",
  ];

  // 2. State to hold the images we actually want to show
  const [activeImages, setActiveImages] = useState(allImages);

  // 3. Handle Screen Resize to Filter Images
  useEffect(() => {
    const handleResize = () => {
      // Tailwind 'lg' breakpoint is usually 1024px
      if (window.innerWidth < 1024) {
        // Filter out img3 and img6
        const filtered = allImages.filter(
          (img) => !img.includes("img3") && !img.includes("img6"),
        );
        setActiveImages(filtered);
      } else {
        // Show all images on large screens
        setActiveImages(allImages);
      }
    };

    // Run on mount
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 4. Reset index if it goes out of bounds when switching views (e.g. rotating tablet)
  useEffect(() => {
    if (currentIndex >= activeImages.length) {
      setCurrentIndex(0);
    }
  }, [activeImages, currentIndex]);

  // Auto-Play Logic
  useEffect(() => {
    const timer = setInterval(() => {
      // Use activeImages.length instead of images.length
      setCurrentIndex((prev) =>
        prev === activeImages.length - 1 ? 0 : prev + 1,
      );
    }, 8000);

    return () => clearInterval(timer);
  }, [currentIndex, activeImages.length]);

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === activeImages.length - 1 ? 0 : prev + 1,
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? activeImages.length - 1 : prev - 1,
    );
  };

  const handleModalClose = () => {
    setShowPayModal(false);
  };

  return (
    <div
      className="bg-[#F4F6FF] relative w-full flex flex-col justify-center overflow-hidden "
      style={{
        minHeight: "calc(100vh - var(--nav-height, 120px))",
        height: "calc(100dvh - var(--nav-height, 120px))",
      }}
      id="header"
    >
      {/* --- BACKGROUND CAROUSEL --- */}
      <div className="w-full h-full absolute inset-0 z-0 bg-black">
        <div className="w-[70%] h-full absolute bg-linear-90 from-themBlue to-transparent z-10 " />
        <AnimatePresence>
          {/* Ensure activeImages[currentIndex] exists before rendering */}
          {activeImages[currentIndex] && (
            <MotionImage
              key={activeImages[currentIndex]} // Use the image URL as key to trigger animation on change
              src={activeImages[currentIndex]}
              alt={`Slide ${currentIndex}`}
              fill
              sizes="100vw"
              priority={currentIndex === 0}
              className="object-cover"
              initial={{ opacity: 0, scale: 1.0, x: 0 }}
              animate={{ opacity: 1, scale: 1.18, x: 60 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.5, ease: "easeInOut" },
                scale: { duration: 18, ease: "linear" },
                x: { duration: 18, ease: "linear" },
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* --- CONTENT --- */}
      <div className="max-md:pl-2 max-md:pr-9 max-md:pt-[4.5rem] max-md:pb-10 max-aboveIpadAir:px-8 aboveIpadAir:max-w-300 mx-auto w-full relative z-20 pt-10 pb-20 flex flex-col justify-center h-full max-md:items-center pointer-events-none">
        <div className="flex flex-col max-md:items-center lg:flex-row gap-12 items-start justify-between p-2 sm:p-8 rounded-3xl relative">
          <div className="w-full lg:w-[60%] flex flex-col max-md:items-center gap-4 relative z-30 pointer-events-auto">
            {/* Top Tagline */}
            <div className=" p-1 rounded-md inline-block mb-0 w-fit">
              <h2 className="text-[#FFC233] text-2xl font-medium">
                A leading CBSE school in North Bangalore,
              </h2>
            </div>

            {/* Main Heading Blocks */}
            <div className="flex flex-col gap-2 items-start max-md:items-center">
              <div className="px-0 py-1 rounded-md w-fit flex flex-col gap-2 font-zala-sans">
                {/* First Row */}
                <motion.h1
                  transition={{ delay: 0.1 }}
                  initial={{ color: "transparent" }}
                  animate={{ color: "#0D1D85" }}
                  className="relative text-themBlue line-clamp-3 text-3xl md:text-3xl lg:text-5xl font-bold w-fit"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    className="absolute bg-white h-full z-[-1]"
                  />
                  Just 5KM from
                </motion.h1>

                {/* Second Row */}
                <motion.h1
                  transition={{ delay: 0.5 }} // Delay the text color change
                  initial={{ color: "transparent" }}
                  animate={{ color: "#0D1D85" }}
                  className="relative text-themBlue line-clamp-3 text-3xl md:text-3xl lg:text-5xl font-bold w-fit"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    // This transition ensures it starts AFTER the first one (0.4s delay)
                    transition={{ delay: 0.4, duration: 0.4, ease: "easeOut" }}
                    className="absolute bg-white h-full z-[-1]"
                  />
                  Yelahanka New Town.
                  <br />
                </motion.h1>
              </div>
            </div>

            {/* Description Text */}
            <p className=" text-white text-lg lg:text-xl max-w-lg mt-4 font-medium  rounded-md text-center lg:text-left">
              One of the best CBSE Schools in NORTH BANGALORE, <br /> National
              Public School, Singanayakanahalli is near you!
            </p>

            {/* Apply Now Button */}
            <button
              onClick={() => router.push("/admission/register")}
              
className="group mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#FFC233] px-5 py-2.5 text-base font-bold text-themBlue shadow-sm transition-all duration-300 ease-in-out hover:translate-x-2 hover:shadow-md cursor-pointer z-10"
>
              <FaArrowRight className="bg-themBlue text-[#FFC233] rounded-full p-1 box-content w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* --- NAVIGATION CONTROLS --- */}
      <div className="absolute bottom-8 left-0 w-full flex justify-between px-8 z-30 pointer-events-auto">
        {/* PREVIOUS BUTTON */}
        <button
          onClick={handlePrev}
          className="cursor-pointer w-12 h-12 rounded-full border border-white/50 bg-black/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm group"
          aria-label="Previous Slide"
        >
          <FaChevronLeft className="group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* NEXT BUTTON */}
        <button
          onClick={handleNext}
          className="cursor-pointer w-12 h-12 rounded-full border border-white/50 bg-black/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm group"
          aria-label="Next Slide"
        >
          <FaChevronRight className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <PaymentPromptModal
        isOpen={showPayModal}
        onClose={handleModalClose}
        formData={submittedData}
      />
    </div>
  );
}
