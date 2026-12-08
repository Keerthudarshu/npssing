"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { urlFor } from "./../../../lib/sanity";
import { CloseCircle, Play } from "iconsax-react";

export default function GalleryCard({ event }) {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const allMedia = event.images || [];

  const isAnnualDay =
    event.slug === "annual-day-2024-25" ||
    event.slug?.current === "annual-day-2024-25" ||
    (typeof event.title === "string" &&
      event.title.toLowerCase().includes("annual day") &&
      event.title.includes("2024"));

  const isYogaDay =
    event.slug === "yoga-day" ||
    event.slug?.current === "yoga-day" ||
    (typeof event.title === "string" &&
      event.title.toLowerCase().includes("yoga day") &&
      (event.date?.startsWith("2025") || event.date?.startsWith("2026")));

  const displayedMedia = isAnnualDay
    ? allMedia.slice(0, 8)
    : isYogaDay
    ? allMedia
    : allMedia.slice(0, 4);

  const getImageSrc = (media) => {
    if (!media) return "";
    if (media.src) return media.src;
    if (media.url && !media.asset) return media.url;
    if (typeof media === "string") return media;
    try {
      return urlFor(media).url();
    } catch {
      return media.url || media.src || "";
    }
  };

  // Helper function to format date as dd/mm/yy
  const formatEventDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = String(date.getFullYear());

    return `${day}/${month}/${year}`;
  };

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedMedia) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedMedia]);

  const closeModal = (e) => {
    if (e) e.stopPropagation();
    setSelectedMedia(null);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      {/* 1. Full View Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
          onClick={closeModal}
        >
          {/* High-Contrast Close Header */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-end items-center z-[10000] bg-gradient-to-b from-black/70 to-transparent">
            <button
              onClick={closeModal}
              className="text-white transition-all cursor-pointer p-2 bg-black/20 rounded-full"
            >
              <CloseCircle color="white" size={40} variant="Bold" />
            </button>
          </div>

          <div
            className="relative w-full h-full flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedMedia._type === "image" ? (
              <img
                src={getImageSrc(selectedMedia)}
                className="max-w-full max-h-[85vh] object-contain shadow-2xl"
                alt="Full View"
              />
            ) : (
              <video
                controls
                autoPlay
                className="max-w-full max-h-[85vh] shadow-2xl"
              >
                <source src={selectedMedia.videoUrl} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      )}

      {/* 2. Content Header */}
      <div className="flex flex-col gap-2 mb-6">
        <span className="text-[#FFC233] font-bold text-sm tracking-widest uppercase bg-[#0D1D85] w-fit px-3 py-1 rounded-full">
          {formatEventDate(event.date)}
        </span>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h3 className="text-[#0D1D85] text-2xl md:text-3xl font-bold">
            {event.title}
          </h3>

          <Link
            href={`/gallery/${event.slug}`}
            className="hidden md:flex items-center gap-2 !text-[#0D1D85] font-bold group hover:text-orange-500 transition-colors"
          >
            VIEW ALBUM
            <span className="bg-[#0D1D85] text-white rounded-full w-6 h-6 flex items-center justify-center group-hover:bg-orange-500 transition-all group-hover:translate-x-1 pb-0.5 pl-0.25">
              +
            </span>
          </Link>
        </div>
      </div>

      {/* 3. Media Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {displayedMedia.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedMedia(item)}
            className="relative h-32 md:h-40 rounded-xl overflow-hidden border border-gray-100 bg-black group/media cursor-pointer"
          >
            {item._type === "image" ? (
              <img
                src={getImageSrc(item)}
                alt="gallery preview"
                className="w-full h-full object-cover transition-transform duration-500 group-hover/media:scale-105"
              />
            ) : (
              <div className="relative w-full h-full">
                <video
                  className="w-full h-full object-cover opacity-80"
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

                {/* Video Indicator */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-[#FFC233] rounded-full w-12 h-12 flex items-center justify-center shadow-2xl group-hover/media:scale-110 transition-transform duration-300 rotate-120">
                    <Play
                      size={24}
                      color="#0D1D85"
                      variant="Bold"
                      className="ml-1"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 md:hidden flex justify-end">
        <Link
          href={`/gallery/${event.slug}`}
          className="text-[#0D1D85] font-bold"
        >
          View Album →
        </Link>
      </div>
    </div>
  );
}
