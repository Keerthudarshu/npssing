"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
} from "react-icons/fa";

const culturalImages = [
  { src: "/assets/cultural/cultural1.png" },
  { src: "/assets/cultural/cultural2.jpeg" },
  { src: "/assets/cultural/cultural3.jpeg" },
  { src: "/assets/cultural/cultural4.png" },
  { src: "/assets/cultural/cultural5.jpeg" },
];

export default function CulturalandLiteraryFeats() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const handleNext = useCallback(() => {
    setSelectedImageIndex((prev) => (prev + 1) % culturalImages.length);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedImageIndex(
      (prev) => (prev - 1 + culturalImages.length) % culturalImages.length
    );
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  useEffect(() => {
    if (selectedImageIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [selectedImageIndex, handleNext, handlePrev, closeLightbox]);

  return (
    <div className="bg-white min-h-screen py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Page Heading */}
        <div className="mb-14 text-center">
          <h1 className="text-[#0D1D85] text-4xl md:text-5xl font-bold">
            Cultural and Literary Feats
          </h1>
          <div className="h-[4px] w-24 bg-[#ffc038] mt-6 rounded-full mx-auto" />
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Celebrating our students&apos; artistic expressions, literary
            brilliance, and outstanding achievements in inter-school
            competitions.
          </p>
        </div>

        {/* Academic Year Group */}
        <div className="mb-16">
          <h2 className="mb-8 text-2xl md:text-3xl font-bold uppercase tracking-wide text-[#ffc038]">
            Academic Year 2026 - 2027
          </h2>

          {/* Event Category Heading */}
          <div className="mb-12">
            <h3 className="mb-6 border-l-4 border-[#ffc038] pl-4 text-lg font-semibold uppercase tracking-tight text-[#333389] md:text-xl">
              INTER-SCHOOL CULTURAL &amp; LITERARY COMPETITIONS
            </h3>

            {/* Gallery Grid */}
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {culturalImages.map((item, index) => (
                <div
                  key={`${item.src}-${index}`}
                  onClick={() => setSelectedImageIndex(index)}
                  className="group relative w-full h-72 sm:h-80 overflow-hidden rounded-2xl bg-gradient-to-b from-gray-50 to-gray-100 border border-gray-200/80 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-1 flex items-center justify-center p-3"
                >
                  {/* Image with preserved aspect ratio */}
                  <img
                    src={item.src}
                    alt={`Cultural and Literary Feat ${index + 1}`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Hover Overlay with View Badge */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="flex items-center gap-2 text-white font-medium bg-[#0D1D85]/80 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs sm:text-sm shadow-md">
                      <FaExpand className="text-xs" />
                      <span>View</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2.5 rounded-full hover:bg-white/10 transition-colors z-50 cursor-pointer"
            aria-label="Close"
          >
            <FaTimes size={28} />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-50 cursor-pointer hidden sm:block"
            aria-label="Previous image"
          >
            <FaChevronLeft size={32} />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-50 cursor-pointer hidden sm:block"
            aria-label="Next image"
          >
            <FaChevronRight size={32} />
          </button>

          {/* Modal Content */}
          <div
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={culturalImages[selectedImageIndex].src}
              alt={`Cultural and Literary Feat ${selectedImageIndex + 1}`}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-3 text-center text-white/70 text-xs sm:text-sm">
              {selectedImageIndex + 1} / {culturalImages.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
