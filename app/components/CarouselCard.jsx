"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function CarouselCard({
  images = [],
  className = "",
  imageClassName = "object-cover object-center",
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const lastPaginateTime = useRef(0);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      zIndex: 1,
      opacity: 1,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 1,
    }),
  };

  const transitionSettings = {
    x: { type: "tween", ease: "easeInOut", duration: 0.6 },
    opacity: { duration: 0.2 },
  };

  const paginate = useCallback(
    (newDirection) => {
      if (!Array.isArray(images) || images.length === 0) return;
      const now = Date.now();
      if (now - lastPaginateTime.current < 400) return;
      lastPaginateTime.current = now;

      setDirection(newDirection);
      setCurrentIndex((prevIndex) => {
        let nextIndex = prevIndex + newDirection;
        if (nextIndex < 0) nextIndex = images.length - 1;
        if (nextIndex >= images.length) nextIndex = 0;
        return nextIndex;
      });
    },
    [images]
  );

  useEffect(() => {
    if (!Array.isArray(images) || images.length <= 1) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 4000);
    return () => clearInterval(timer);
  }, [currentIndex, paginate, images]);

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

  const handleDragEnd = (e, { offset, velocity }) => {
    if (!Array.isArray(images) || images.length <= 1) return;
    const swipe = swipePower(offset.x, velocity.x);
    if (swipe < -swipeConfidenceThreshold || offset.x < -40) {
      paginate(1);
    } else if (swipe > swipeConfidenceThreshold || offset.x > 40) {
      paginate(-1);
    }
  };

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const handleTouchStart = (e) => {
    if (!Array.isArray(images) || images.length <= 1) return;
    touchEndX.current = null;
    touchStartX.current = e.targetTouches?.[0]?.clientX ?? null;
  };

  const handleTouchMove = (e) => {
    if (!Array.isArray(images) || images.length <= 1) return;
    touchEndX.current = e.targetTouches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (!Array.isArray(images) || images.length <= 1) return;
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      paginate(1);
    } else if (distance < -40) {
      paginate(-1);
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!Array.isArray(images) || images.length === 0) return null;

  const currentItem = images[currentIndex];
  const currentSrc = typeof currentItem === "string" ? currentItem : currentItem?.src;
  const currentImgClass = (typeof currentItem === "object" && currentItem?.className) || imageClassName;

  const hasHeightClass = /(?:^|\s)h-/.test(className);

  return (
    // FIX: Only add 'h-full' if caller has not specified a custom height class
    <div className={`relative group ${className.includes("bg-") ? "" : "bg-gray-100"} overflow-hidden w-full ${hasHeightClass ? "" : "h-full"} ${className}`}>
      
      <div 
        className="w-full h-full relative overflow-hidden touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={currentIndex}
            src={currentSrc}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transitionSettings}
            drag={images.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={handleDragEnd}
            draggable={false}
            alt={`Slide ${currentIndex + 1}`}
            className={`absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing select-none ${currentImgClass}`}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/5 pointer-events-none z-10"></div>
      </div>

      {/* Nav Buttons */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => paginate(-1)}
            className="absolute left-3 md:left-4 cursor-pointer top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white text-[#0D1D85] p-2.5 md:p-3 rounded-full backdrop-blur-md transition-all opacity-80 hover:opacity-100 shadow-md z-20 flex items-center justify-center"
          >
            <FaChevronLeft className="text-sm md:text-base" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => paginate(1)}
            className="absolute right-3 md:right-4 cursor-pointer top-1/2 -translate-y-1/2 bg-white/60 hover:bg-white text-[#0D1D85] p-2.5 md:p-3 rounded-full backdrop-blur-md transition-all opacity-80 hover:opacity-100 shadow-md z-20 flex items-center justify-center"
          >
            <FaChevronRight className="text-sm md:text-base" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-2 z-20">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className="p-1 cursor-pointer flex items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-themeOrangeColor w-4 h-2"
                      : "bg-white/60 w-2 h-2 hover:bg-white"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
