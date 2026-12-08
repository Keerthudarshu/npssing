"use client";
import React, { useState, useEffect, useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function ParentRole() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const images = [
    "/assets/parents/parent1.jpg",
    "/assets/parents/parent2.jpg",
    "/assets/parents/parent3.jpg",
    "/assets/parents/parent4.jpg",
    "/assets/parents/parent5.jpg",
  ];

  // --- Animation Configurations ---

  // Variants define the state at different points of the animation cycles
  const variants = {
    enter: (direction) => ({
      // Start off-screen to the right or left depending on direction
      x: direction > 0 ? '100%' : '-100%', 
      zIndex: 1, // Ensure entering image is on top
      opacity: 1, 
    }),
    center: {
      zIndex: 1,
      x: 0, // Center position
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0, // Ensure exiting image is behind
      // Exit off-screen to the opposite side
      x: direction < 0 ? '100%' : '-100%',
      opacity: 1, 
    }),
  };

  // Transition defines *how* it moves between variants
  // Switched from spring to tween for a smoother, softer glide.
  const transitionSettings = {
    x: { type: "tween", ease: "easeInOut", duration: 0.6 },
    opacity: { duration: 0.2 },
  };

  // --- Navigation Logic ---

  // Safe Index Navigation (loops around)
  const paginate = useCallback((newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = images.length - 1;
      if (nextIndex >= images.length) nextIndex = 0;
      return nextIndex;
    });
  }, [images.length]);

  // Auto-scroll effect
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1); // Always scroll right automatically
    }, 4000);

    // Cleanup resets the timer on any manual interaction (click or swipe)
    return () => clearInterval(timer);
  }, [currentIndex, paginate]);

  // --- Swipe Gesture Logic ---

  // Helper to determine if a swipe happened based on distance and velocity
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = swipePower(offset.x, velocity.x);

    if (swipe < -swipeConfidenceThreshold) {
      // Swiped Left -> Go Next
      paginate(1);
    } else if (swipe > swipeConfidenceThreshold) {
      // Swiped Right -> Go Prev
      paginate(-1);
    }
    // If threshold isn't met, it snaps back (handled by dragConstraints)
  };


  return (
    <div className="bg-themeBg min-h-screen">
      {/* --- Header --- */}
      <div className="bg-themeOrangeColor relative py-8">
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
          Role Of The Parent
        </h2>
      </div>

      {/* --- Content Section --- */}
      <div className="py-16 px-4 md:px-10 font-sans max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Text Content */}
          <div className="bg-white lg:col-span-7 rounded-[2rem] p-8 md:p-12 shadow-sm text-[#0D1D85] flex flex-col justify-center gap-6 h-full">
            <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
              PARENTS AS PARTNERS
            </h3>

            <div className="text-sm md:text-[15px] leading-relaxed text-justify flex flex-col gap-4 font-medium opacity-90">
              <p>
                Parental encouragement and support for learning activities at
                home is a critical part of the child’s education. Parents are
                the first and continuing educators of their children.
              </p>
              <p>
                Research has shown that parental engagement has a positive
                impact on many indicators of student achievement, including
                better social skills, improved behaviour, better adaptation to
                school and efficacy for learning.
              </p>
              <p>
                National Public School believes in a holistic partnership between
                the home and school. By working together the faculty and parents
                can create and impart a high-quality educational program for
                children.
              </p>
            </div>
          </div>

          {/* Right Column: Framer Motion Carousel */}
          <div className="lg:col-span-5 h-[400px] lg:h-auto min-h-[400px] relative group rounded-[2rem] overflow-hidden shadow-sm bg-gray-100">
            
            {/* Image Container with Swipe functionality */}
            <div className="w-full h-full relative overflow-hidden rounded-[2rem] touch-pan-y">
              <AnimatePresence initial={false} custom={direction}>
                <motion.img
                  key={currentIndex}
                  src={images[currentIndex]}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transitionSettings}
                  // --- Swipe Props ---
                  drag="x" // Enable horizontal dragging
                  dragConstraints={{ left: 0, right: 0 }} // Snap back boundaries
                  dragElastic={1} // Feel of the pull
                  onDragEnd={handleDragEnd} // Handle the drop
                  // -------------------
                  alt={`Slide ${currentIndex + 1}`}
                  className="absolute inset-0 w-full h-full object-cover cursor-grab active:cursor-grabbing"
                />
              </AnimatePresence>
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/5 pointer-events-none rounded-[2rem] z-10"></div>
            </div>

            {/* Left Arrow (Desktop Hover) */}
            <button
              onClick={() => paginate(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white cursor-pointer text-white hover:text-[#0D1D85] p-3 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 shadow-lg z-20 hidden md:block"
            >
              <FaChevronLeft size={20} />
            </button>

            {/* Right Arrow (Desktop Hover) */}
            <button
              onClick={() => paginate(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white cursor-pointer text-white hover:text-[#0D1D85] p-3 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 shadow-lg z-20 hidden md:block"
            >
              <FaChevronRight size={20} />
            </button>

            {/* Bottom Dots Indicator */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
              {images.map((_, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                    index === currentIndex ? "bg-themeOrangeColor w-4" : "bg-white/60"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}