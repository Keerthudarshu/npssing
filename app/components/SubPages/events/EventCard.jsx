"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { urlFor } from "./../../../lib/sanity";
import { CloseCircle, Play } from "iconsax-react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function EventCard({ event }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const allMedia = event.images || [];

  const eventImages = useMemo(() => {
    return allMedia.filter(
      (item) =>
        item &&
        (item._type === "image" ||
          (item._type !== "videoFile" && !item.videoUrl))
    );
  }, [allMedia]);

  const handleNext = useCallback(() => {
    if (eventImages.length <= 1) return;
    setSelectedImageIndex((prev) =>
      prev === null ? 0 : (prev + 1) % eventImages.length
    );
  }, [eventImages.length]);

  const handlePrev = useCallback(() => {
    if (eventImages.length <= 1) return;
    setSelectedImageIndex((prev) =>
      prev === null ? 0 : (prev - 1 + eventImages.length) % eventImages.length
    );
  }, [eventImages.length]);

  const closeModal = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  // Prevent scrolling when Image Modal is open & handle keyboard navigation
  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e) => {
        if (e.key === "Escape") closeModal();
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedImageIndex, handleNext, handlePrev, closeModal]);

  const currentImage =
    selectedImageIndex !== null && eventImages[selectedImageIndex]
      ? eventImages[selectedImageIndex]
      : null;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      {/* 1. Full View Modal (Only for Images) */}
      {selectedImageIndex !== null && currentImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={closeModal}
        >
          {/* High-Contrast Header with Close Button & Counter */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-[10000] bg-gradient-to-b from-black/80 to-transparent">
            <span className="text-white/80 text-sm md:text-base font-semibold px-3 py-1 bg-black/40 rounded-full">
              {selectedImageIndex + 1} / {eventImages.length}
            </span>
            <button
              type="button"
              onClick={closeModal}
              className="transition-all p-2 bg-black/40 rounded-full cursor-pointer hover:bg-black/60"
              aria-label="Close"
            >
              <CloseCircle size={40} variant="Bold" color="white" />
            </button>
          </div>

          {/* Previous / Next Navigation Controls */}
          {eventImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 transition-all z-[10001] cursor-pointer"
                aria-label="Previous image"
              >
                <FaChevronLeft size={28} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 transition-all z-[10001] cursor-pointer"
                aria-label="Next image"
              >
                <FaChevronRight size={28} />
              </button>
            </>
          )}

          <img
            src={urlFor(currentImage).url()}
            className="max-w-full max-h-[85vh] object-contain shadow-2xl rounded-sm"
            alt="Full View"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* 2. Content Header */}
      <div className="flex flex-col gap-2 mb-6">
        <span className="text-[#FFC233] font-bold text-sm tracking-widest uppercase bg-themBlue w-fit px-3 py-1 rounded-full">
          {event.date}
        </span>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h3 className="text-themBlue text-2xl md:text-3xl font-bold">
            {event.title}
          </h3>

          <Link
            href={`/events/${event.slug}`}
            className="hidden md:flex items-center gap-2 !text-themBlue font-bold group hover:text-orange-500 transition-colors"
          >
            VIEW MORE
            <span className="bg-themBlue text-white rounded-full w-6 h-6 flex items-center justify-center group-hover:bg-orange-500 transition-all group-hover:translate-x-1 pb-0.5 pl-0.25">
              +
            </span>
          </Link>
        </div>
      </div>

      {/* 3. Media Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {allMedia.slice(0, 4).map((item, idx) => (
          <div
            key={idx}
            className="relative h-32 md:h-40 rounded-xl overflow-hidden border border-gray-100 bg-black group/media"
          >
            {item._type === "image" ? (
              <img
                src={urlFor(item).url()}
                alt="event gallery"
                className="w-full h-full object-cover transition-transform duration-500 group-hover/media:scale-105 cursor-pointer"
                onClick={() => {
                  const idx = eventImages.findIndex(
                    (img) =>
                      img === item ||
                      (img._key && img._key === item._key)
                  );
                  setSelectedImageIndex(idx !== -1 ? idx : 0);
                }}
              />
            ) : (
              <div className="relative w-full h-full">
                <video
                  className="w-full h-full object-cover opacity-80 transition-opacity group-hover/media:opacity-100"
                  preload="metadata"
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                >
                  <source src={item.videoUrl} type="video/mp4" />
                </video>

                {/* Centered Play Indicator */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover/media:opacity-0 transition-opacity">
                  <div className="bg-[#FFC233] rounded-full w-10 h-10 flex items-center justify-center shadow-lg">
                    <Play
                      size={20}
                      color="#0D1D85"
                      className="rotate-120"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile Button */}
      <div className="mt-6 md:hidden flex justify-end">
        <Link
          href={`/events/${event.slug}`}
          className="flex items-center gap-2 text-themBlue font-bold"
        >
          View More →
        </Link>
      </div>
    </div>
  );
}
