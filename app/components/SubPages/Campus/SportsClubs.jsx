"use client";

import React from "react";
import CarouselCard from "../../CarouselCard";
import ClubsIntro from "../Clubs/ClubsIntro";
import HeritageClub from "../Clubs/HeritageClub";
import LiteraryClub from "../Clubs/LiteraryClub";
import ScienceClub from "../Clubs/ScienceClub";
import FineArtsClub from "../Clubs/FineArtsClub";
import ArtsAndCraft from "../Clubs/ArtAndCraftClub";

export default function SportsClubs() {
  // Box 1 — Basketball
  const carousel1 = [
    "/assets/sports%20&%20club/basket%20ball/48.jpg",
    "/assets/sports%20&%20club/basket%20ball/50.jpg",
    "/assets/sports%20&%20club/basket%20ball/55.jpg",
    "/assets/sports%20&%20club/basket%20ball/58.jpg",
    "/assets/sports%20&%20club/basket%20ball/66.jpg",
    "/assets/sports%20&%20club/basket%20ball/67.jpg",
  ];

  // Box 2 — Football
  const carousel2 = [
    "/assets/sports%20&%20club/football/10.jpg",
    "/assets/sports%20&%20club/football/11.jpg",
    "/assets/sports%20&%20club/football/17.jpg",
    "/assets/sports%20&%20club/football/18.jpg",
    "/assets/sports%20&%20club/football/19.jpg",
    "/assets/sports%20&%20club/football/20.jpg",
  ];

  // Box 3 — T-Ball
  const carousel3 = [
    "/assets/sports%20&%20club/T%20ball/33.jpg",
    "/assets/sports%20&%20club/T%20ball/34.jpg",
    "/assets/sports%20&%20club/T%20ball/35.jpg",
    "/assets/sports%20&%20club/T%20ball/36.jpg",
    "/assets/sports%20&%20club/T%20ball/38.jpg",
    "/assets/sports%20&%20club/T%20ball/41.jpg",
  ];

  // Section 1 — Yoga
  const carousel4 = [
    "/assets/yogaturf/yogaturf1.jpg",
    "/assets/yogaturf/yogaturf2.jpg",
    "/assets/yogaturf/yogaturf3.jpg",
    "/assets/yogaturf/yogaturf4.jpg",
    "/assets/yogaturf/yogaturf5.jpg",
    "/assets/yogaturf/yogaturf6.jpg",
  ];

  // Section 2 — Volleyball
  const carousel5 = [
    "/assets/volleyball/volleyball1.jpg",
    "/assets/volleyball/volleyball2.jpg",
    "/assets/volleyball/volleyball3.jpg",
  ];

  // Section 3 — Skating
  const carousel6 = [
    "/assets/skates/SKATES.jpg",
    "/assets/skates/SKATES1.jpg",
  ];

  const sportsList = [
    "Athletics",
    "Cricket",
    "Table Tennis",
    "Skating",
    "Badminton",
    "Football",
    "Throw ball",
    "Basketball",
    "Yoga",
    "Volley ball",
  ];

  return (
    <div
      className="bg-themeBg py-16 px-4 md:px-10 font-sans"
      id="health"
    >
      <div className="max-w-7xl mx-auto">

        {/* =========================================
            PAGE HEADING
        ========================================= */}
        <div className="text-center mb-12">
          <p className="text-[#FDB913] text-sm md:text-base font-bold uppercase tracking-[0.3em] mb-2">
            CAMPUS FACILITIES
          </p>

          <h1 className="text-[#0D1D85] text-4xl md:text-5xl font-bold">
            Sports & Clubs
          </h1>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>

            <span className="w-2.5 h-2.5 bg-[#0D1D85] rounded-full"></span>

            <span className="w-9 h-[3px] bg-[#FDB913] rounded-full"></span>
          </div>
        </div>

        {/* =========================================
            TOP CONTENT CARD
        ========================================= */}
        <div className="bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6 mb-8">

          <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold uppercase">
            Sports & Clubs
          </h3>

          <div className="text-[#0D1D85] text-sm md:text-[15px] leading-relaxed font-medium opacity-90">

            <p className="mb-4">
              The following sports facilities are provided in our school:
            </p>

            <ul className="grid grid-cols-2 md:grid-cols-4 gap-y-2 gap-x-4 list-disc pl-5">
              {sportsList.map((sport, index) => (
                <li key={index} className="pl-1">
                  {sport}
                </li>
              ))}
            </ul>

          </div>
        </div>

        {/* =========================================
            THREE IMAGE CAROUSELS
        ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Carousel 1 - Basketball */}
          <div className="relative w-full max-w-[350px] md:max-w-[360px] mx-auto aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-sm bg-white">
            <CarouselCard
              images={carousel1}
              className="w-full h-full rounded-xl md:rounded-2xl bg-white"
              imageClassName="w-full h-full object-contain rounded-xl md:rounded-2xl"
            />
          </div>

          {/* Carousel 2 - Football */}
          <div className="relative w-full max-w-[350px] md:max-w-[360px] mx-auto aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-sm bg-white">
            <CarouselCard
              images={carousel2}
              className="w-full h-full rounded-xl md:rounded-2xl bg-white"
              imageClassName="w-full h-full object-contain rounded-xl md:rounded-2xl"
            />
          </div>

          {/* Carousel 3 - T-Ball */}
          <div className="relative w-full max-w-[350px] md:max-w-[360px] mx-auto aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-sm bg-white">
            <CarouselCard
              images={carousel3}
              className="w-full h-full rounded-xl md:rounded-2xl bg-white"
              imageClassName="w-full h-full object-contain rounded-xl md:rounded-2xl"
            />
          </div>

        </div>

        {/* =========================================
            THREE EMPTY IMAGE SECTIONS
        ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

          {/* Empty Image Section 1 */}
          <div className="relative w-full max-w-[350px] md:max-w-[360px] mx-auto aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-sm bg-white">
            {carousel4 && carousel4.length > 0 && (
              <CarouselCard
                images={carousel4}
                className="w-full h-full rounded-xl md:rounded-2xl bg-white"
                imageClassName="w-full h-full object-cover rounded-xl md:rounded-2xl"
              />
            )}
          </div>

          {/* Empty Image Section 2 */}
          <div className="relative w-full max-w-[350px] md:max-w-[360px] mx-auto aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-sm bg-white">
            {carousel5 && carousel5.length > 0 && (
              <CarouselCard
                images={carousel5}
                className="w-full h-full rounded-xl md:rounded-2xl bg-white"
                imageClassName="w-full h-full object-cover rounded-xl md:rounded-2xl"
              />
            )}
          </div>

          {/* Empty Image Section 3 */}
          <div className="relative w-full max-w-[350px] md:max-w-[360px] mx-auto aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-sm bg-white">
            {carousel6 && carousel6.length > 0 && (
              <CarouselCard
                images={carousel6}
                className="w-full h-full rounded-xl md:rounded-2xl bg-white"
                imageClassName="w-full h-full object-cover rounded-xl md:rounded-2xl"
              />
            )}
          </div>

        </div>

        {/* =========================================
            CLUBS
        ========================================= */}
        <div className="mt-12">
          <ClubsIntro />
          <HeritageClub />
          <LiteraryClub />
          <ScienceClub />
          <FineArtsClub />
          <ArtsAndCraft />
        </div>
      </div>
    </div>
  );
}