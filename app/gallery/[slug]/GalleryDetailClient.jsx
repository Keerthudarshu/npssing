"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import PageMainTitle from "@/app/components/common/PageMainTitle";
import { ArrowLeft, CloseCircle } from "iconsax-react";
import { urlFor } from "../../lib/sanity";

export default function GalleryDetailClient({ event }) {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(null);

  // Prevent scrolling when Image Modal is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  const galleryMedia = event.images || [];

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

  return (
    <div className="bg-[#F4F6FF] min-h-screen pb-20">
      {/* Full View Modal (Only for Images) */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* High-Contrast Close Button */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-end items-center z-[10000] bg-gradient-to-b from-black/80 to-transparent">
            <button
              onClick={() => setSelectedImage(null)}
              className="!text-white h transition-all p-2 bg-black/40 rounded-full cursor-pointer  border-white/20"
            >
              <CloseCircle size={40} variant="Bold" color="white" />
            </button>
          </div>

          <img
            src={getImageSrc(selectedImage)}
            className="max-w-full max-h-[85vh] object-contain shadow-2xl rounded-sm"
            alt="Full View"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <PageMainTitle title={event.title} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mt-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex gap-2 !text-themBlue font-semibold items-center text-lg cursor-pointer hover:underline"
          >
            <ArrowLeft size={20} color="#0D1D85" />
            Back to Gallery
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mt-10">
          {/* Hero Section */}
          {galleryMedia.length > 0 && (
            <div className="w-full h-64 md:h-96 relative bg-black">
              {galleryMedia[0]._type === "image" ? (
                <img
                  src={getImageSrc(galleryMedia[0])}
                  alt={event.title}
                  className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setSelectedImage(galleryMedia[0])}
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

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {galleryMedia.map((item, index) => (
                <div
                  key={index}
                  className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all bg-gray-100"
                >
                  {item._type === "image" ? (
                    <img
                      src={getImageSrc(item)}
                      alt={`Gallery ${index}`}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                      onClick={() => setSelectedImage(item)}
                    />
                  ) : (
                    <video
                      controls
                      className="w-full h-full object-cover bg-black"
                    >
                      <source src={item.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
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
