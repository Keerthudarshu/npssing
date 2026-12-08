"use client";

import React, { useState, useEffect, useCallback } from "react";
import PageMainTitle from "../common/PageMainTitle";
import { boardToppersData } from "../../data/boardToppersData";

export default function BoardToppers() {
  const [modalImage, setModalImage] = useState(null);

  const scrollToElement = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const closeModal = useCallback(() => {
    setModalImage(null);
  }, []);

  useEffect(() => {
    if (!modalImage) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalImage, closeModal]);

  return (
    <div className="bg-[#F4F6FF] min-h-screen pb-24">
      {/* Page Title with School Brand Banner */}
      <PageMainTitle title="Board Toppers" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Intro Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1D85]/10 text-[#0D1D85] text-xs sm:text-sm font-bold tracking-wider uppercase border border-[#0D1D85]/20 mb-3">
            <span>🏆</span>
            <span>Academic Excellence &amp; Milestones</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0D1D85] mb-4 tracking-tight">
            National Public School - Singanayakanahalli
          </h1>
          <div className="h-1.5 w-24 bg-[#FFC233] mx-auto rounded-full mb-5" />
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            Celebrating the stellar academic performance, dedication, and outstanding milestones of our students across Grade X and Grade XII CBSE Board Examinations.
          </p>
        </div>

        {/* Quick Year Jump Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-semibold text-[#0D1D85] mr-1 uppercase tracking-wide">
            Jump to Academic Year:
          </span>
          {boardToppersData.map((group) => (
            <button
              key={group.id}
              onClick={() => scrollToElement(group.id)}
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white text-[#0D1D85] border-2 border-[#0D1D85]/30 hover:border-[#0D1D85] hover:bg-[#0D1D85] hover:text-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-1.5"
            >
              <span>🎓</span>
              <span>{group.yearShort || group.year}</span>
            </button>
          ))}
        </div>

        {/* ========================================================= */}
        {/* BOARD TOPPERS ACADEMIC YEARS (DESCENDING ORDER)           */}
        {/* ========================================================= */}
        <div className="space-y-16 sm:space-y-24">
          {boardToppersData.map((yearGroup, yearIndex) => (
            <section
              key={yearGroup.id}
              id={yearGroup.id}
              className="scroll-mt-28"
            >
              {/* Academic Year Header Banner */}
              <div className="bg-gradient-to-r from-[#0D1D85] via-[#152a9e] to-[#0D1D85] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 mb-8 shadow-xl relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#FFC233]/10 transform skew-x-12 pointer-events-none" />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFC233] text-[#0D1D85] text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3 shadow">
                    <span>{yearGroup.year}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-wide">
                    {yearGroup.sectionTitle}
                  </h2>
                  <div className="h-1 w-20 bg-[#FFC233] mt-3 rounded-full" />
                </div>
              </div>

              {/* Subsections: Grade X Board Toppers and Grade XII Board Toppers */}
              <div className="space-y-8 sm:space-y-10">
                {yearGroup.grades.map((gradeSection, gradeIndex) => (
                  <GradeSectionCard
                    key={gradeSection.id}
                    gradeSection={gradeSection}
                    isPriority={yearIndex === 0 && gradeIndex === 0}
                    onOpenModal={setModalImage}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Unified Fullscreen Image Preview Lightbox Modal */}
      {modalImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-slate-50">
              <h4 className="text-base sm:text-lg font-bold text-[#0D1D85] truncate pr-4">
                {modalImage.alt || "Board Toppers"}
              </h4>
              <button
                onClick={closeModal}
                className="w-9 h-9 rounded-full bg-gray-200 hover:bg-[#0D1D85] hover:text-white flex items-center justify-center text-gray-700 transition-colors text-lg font-bold cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
            <div className="relative w-full h-[65vh] sm:h-[75vh] bg-[#F4F6FF] flex items-center justify-center p-4">
              <img
                src={modalImage.src}
                alt={modalImage.alt || "Enlarged view"}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ImageCardItem({ img, isPriority, onOpenModal, isPortrait }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full rounded-2xl border-2 border-dashed border-[#0D1D85]/30 bg-[#F4F6FF] p-6 flex flex-col items-center justify-center text-center">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFC233] text-[#0D1D85] mb-2">
          Image Awaiting Placement
        </span>
        <p className="text-xs font-mono text-[#0D1D85] font-semibold mb-2">{img.src}</p>
        <p className="text-xs text-gray-600 max-w-xs leading-relaxed">
          Please place the image file at:
          <br />
          <code className="bg-white px-2 py-1 rounded border border-gray-200 mt-1 inline-block text-[11px] text-[#0D1D85]">
            public{img.src}
          </code>
        </p>
      </div>
    );
  }

  return (
    <div
      onClick={() => onOpenModal(img)}
      className="group relative w-full rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex items-center justify-center"
    >
      <img
        src={img.src}
        alt={img.alt}
        loading={isPriority ? "eager" : "lazy"}
        onError={() => setHasError(true)}
        className="w-full max-w-full h-auto object-contain block mx-auto group-hover:scale-[1.01] transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-[#0D1D85]/0 group-hover:bg-[#0D1D85]/10 transition-colors duration-300 flex items-end justify-center p-3 pointer-events-none">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0D1D85] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
          Click to Enlarge
        </span>
      </div>
    </div>
  );
}

function GradeSectionCard({ gradeSection, isPriority, onOpenModal }) {
  const hasImages = gradeSection.images && gradeSection.images.length > 0;

  // Determine if image is portrait (e.g., individual student portraits in 2022-23)
  const isPortraitSingle =
    hasImages &&
    gradeSection.images.length === 1 &&
    (gradeSection.images[0].src.includes("Snehasiri") ||
      gradeSection.images[0].src.includes("board1") ||
      gradeSection.images[0].src.includes("Lakshmi"));

  return (
    <article className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300">
      {/* Subsection Header */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1D85]/10 text-[#0D1D85] text-xs sm:text-sm font-bold tracking-wider uppercase border border-[#0D1D85]/20">
          <span className="w-2 h-2 rounded-full bg-[#0D1D85]" />
          {gradeSection.gradeLabel}
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0D1D85] mt-3 mb-2 leading-tight">
          {gradeSection.heading}
        </h3>
        <div className="h-1.5 w-16 bg-[#FFC233] rounded-full" />
      </div>

      {/* Responsive Grid Layout: Text on one side, Image(s) on the other */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Text Content Column */}
        <div className="lg:col-span-6 flex flex-col justify-start space-y-4">
          {gradeSection.paragraphs.map((para, index) => (
            <p
              key={index}
              className="text-gray-700 text-base sm:text-lg leading-relaxed"
            >
              {para}
            </p>
          ))}
        </div>

        {/* Visual Showcase Column */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center w-full">
          {hasImages ? (
            gradeSection.images.length === 1 ? (
              /* Single Image Layout */
              <div
                className={`w-full ${isPortraitSingle
                    ? "max-w-xs sm:max-w-sm mx-auto"
                    : "max-w-full"
                  }`}
              >
                <ImageCardItem
                  img={gradeSection.images[0]}
                  isPriority={isPriority}
                  onOpenModal={onOpenModal}
                  isPortrait={isPortraitSingle}
                />
              </div>
            ) : (
              /* Multiple Images Layout: Stacked without crop */
              <div className="flex flex-col gap-6 w-full">
                {gradeSection.images.map((img, imgIdx) => (
                  <div key={imgIdx} className="w-full">
                    <ImageCardItem
                      img={img}
                      isPriority={isPriority && imgIdx === 0}
                      onOpenModal={onOpenModal}
                      isPortrait={false}
                    />
                  </div>
                ))}
              </div>
            )
          ) : (
            /* Missing Image Placeholder */
            <div className="w-full min-h-[300px] sm:min-h-[340px] rounded-2xl border-2 border-dashed border-[#0D1D85]/30 bg-gradient-to-br from-[#F4F6FF] to-white p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-inner">
              <div className="w-16 h-16 rounded-2xl bg-[#FFC233]/25 border border-[#FFC233] flex items-center justify-center mb-4 text-[#0D1D85] shadow-sm">
                <svg
                  className="w-8 h-8 text-[#0D1D85]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFC233] text-[#0D1D85] mb-3 shadow-sm">
                Image Awaiting Upload
              </span>

              <h4 className="text-lg font-bold text-[#0D1D85] mb-2">
                {gradeSection.gradeLabel}
              </h4>

              <p className="text-sm text-gray-600 max-w-sm mb-4 leading-relaxed">
                Official Board Topper announcement image is pending release.
              </p>

              <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-500 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>Local asset to be added upon release</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}