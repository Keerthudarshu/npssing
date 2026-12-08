"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, CloseCircle } from "iconsax-react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import PageMainTitle from "@/app/components/common/PageMainTitle";
import { urlFor } from "../../lib/sanity";

export default function EventDetailClient({ event }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const galleryMedia = useMemo(() => event?.images || [], [event?.images]);

  // Extract only image items for navigation
  const galleryImages = useMemo(() => {
    return galleryMedia.filter(
      (item) =>
        item &&
        (item._type === "image" ||
          (item._type !== "videoFile" && !item.videoUrl))
    );
  }, [galleryMedia]);

  const handleNext = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setSelectedImageIndex((prev) =>
      prev === null ? 0 : (prev + 1) % galleryImages.length
    );
  }, [galleryImages.length]);

  const handlePrev = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setSelectedImageIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, [galleryImages.length]);

  const closeModal = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  // Prevent background scroll when image modal is open & handle keyboard navigation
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
    selectedImageIndex !== null && galleryImages[selectedImageIndex]
      ? galleryImages[selectedImageIndex]
      : null;

  return (
    <div className="bg-[#F4F6FF] min-h-screen pb-20">
      {/* Full View Modal (Only for Images) */}
      {selectedImageIndex !== null && currentImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={closeModal}
        >
          {/* High-Contrast Close Button & Counter Header */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-[10000] bg-gradient-to-b from-black/80 to-transparent">
            <span className="text-white/80 text-sm md:text-base font-semibold px-3 py-1 bg-black/40 rounded-full">
              {selectedImageIndex + 1} / {galleryImages.length}
            </span>
            <button
              type="button"
              onClick={closeModal}
              className="transition-all p-2 bg-black/40 rounded-full cursor-pointer hover:bg-black/60"
              aria-label="Close"
            >
              <CloseCircle size={40} color="white" />
            </button>
          </div>

          {/* Previous / Next Navigation Controls */}
          {galleryImages.length > 1 && (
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

      <PageMainTitle title={event.title} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mt-6">
          <Link
            href="/events"
            className="inline-flex gap-2 !text-themBlue font-semibold items-center text-lg cursor-pointer hover:underline"
          >
            <ArrowLeft size={20} color="#0D1D85" />
            Back
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mt-10">
          {/* Hero Section */}
          {galleryMedia.length > 0 && (
            <div className="w-full h-64 md:h-96 relative bg-black">
              {galleryMedia[0]._type === "image" ? (
                <img
                  src={urlFor(galleryMedia[0]).url()}
                  alt={event.title}
                  className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => {
                    const idx = galleryImages.findIndex(
                      (img) =>
                        img === galleryMedia[0] ||
                        (img._key && img._key === galleryMedia[0]._key)
                    );
                    setSelectedImageIndex(idx !== -1 ? idx : 0);
                  }}
                />
              ) : (
                <video controls className="w-full h-full object-contain">
                  <source src={galleryMedia[0].videoUrl} type="video/mp4" />
                </video>
              )}

              <div className="absolute top-4 left-4">
                <span className="bg-[#FFC233] text-[#0D1D85] font-bold px-4 py-2 rounded-lg shadow-md">
                  {event.date}
                </span>
              </div>
            </div>
          )}

          <div className="p-8 md:p-12">
            <h1 className="text-3xl md:text-4xl font-bold text-[#0D1D85] mb-6">
              {event.title}
            </h1>

            <div className="prose max-w-none text-gray-700 text-lg leading-relaxed whitespace-pre-line">
              {event.description}
            </div>

            <hr className="my-10 border-gray-200" />

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {galleryMedia.map((item, index) => (
                <div
                  key={item._key || index}
                  className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all bg-gray-100"
                >
                  {item._type === "image" ? (
                    <img
                      src={urlFor(item).url()}
                      alt={`Gallery ${index}`}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                      onClick={() => {
                        const idx = galleryImages.findIndex(
                          (img) =>
                            img === item ||
                            (img._key && img._key === item._key)
                        );
                        setSelectedImageIndex(idx !== -1 ? idx : 0);
                      }}
                    />
                  ) : (
                    <video
                      controls
                      className="w-full h-full object-cover bg-black"
                    >
                      <source src={item.videoUrl} type="video/mp4" />
                    </video>
                  )}

                  {item._type === "image" && (
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
