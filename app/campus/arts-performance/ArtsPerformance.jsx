"use client";

import React, { useEffect, useState } from "react";

import {
  FaLeaf,
  FaMusic,
  FaChild,
  FaBuilding,
  FaUniversity,
  FaArrowRight,
} from "react-icons/fa";

import CarouselCard from "../../components/CarouselCard";

export default function ArtsPerformance() {
  const [activeTab, setActiveTab] = useState("yoga");

  /* =========================================================
     IMAGES
  ========================================================= */

  const yogaImages = [
    "/assets/facility/yoga_1.jpg",
    "/assets/facility/yoga_co_1.jpg",
    "/assets/facility/yoga_co_2.jpg",
  ];

  const musicImages = [
    "/assets/facility/music1.webp",
    "/assets/facility/music_1.jpg",
    "/assets/facility/music_2.jpg",
    "/assets/facility/music_3.jpg",
    "/assets/facility/music_4.jpg",
  ];

  const danceImages = [
    "/assets/facility/dance_1.jpg",
    "/assets/facility/dance_2.jpg",
  ];

  const amphitheatreImages = [
    "/assets/campus/Amphitheatre2.jpeg",
    "/assets/campus/Amphitheatre.jpg",
    "/assets/campus/Amphitheatre1.png",
  ];

  const auditoriumImages = [
    "/assets/campus/Auditorium.jpg",
  ];

  /* =========================================================
     CONTENT
  ========================================================= */

  const content = {
    yoga: {
      title: "YOGA ROOM",
      subtitle: "Wellbeing & Mindfulness",
      text:
        "The yoga room is thoughtfully designed to promote physical and mental wellbeing. It offers a serene atmosphere for yoga and meditation helping students to reduce stress and improve concentration.",
      images: yogaImages,
      icon: FaLeaf,
    },

    music: {
      title: "MUSIC ROOM",
      subtitle: "Creativity & Expression",
      text:
        "It is equipped with musical instruments and resources. The students can explore their musical talents, learn to play instruments and engage in group practices.",
      images: musicImages,
      icon: FaMusic,
    },

    dance: {
      title: "DANCE ROOM",
      subtitle: "Movement & Expression",
      text:
        "It is a space designed for dance instructor and students to practice. It features mirrors, proper flooring and excellent sound systems enabling students to learn different dance styles and express themselves through graceful movement.",
      images: danceImages,
      icon: FaChild,
    },

    amphitheatre: {
      title: "AMPHITHEATRE",
      subtitle: "Performances & Gatherings",
      text:
        "NPS Singanayakanahalli boasts of an impressive Amphitheatre with a seating capacity of 600, providing an open-air venue for a variety of activities such as assemblies, performances, and outdoor classes.",
      images: amphitheatreImages,
      icon: FaBuilding,
    },

    auditorium: {
      title: "MULTIPURPOSE AUDITORIUM",
      subtitle: "Events & Celebrations",
      text:
        "Our multipurpose auditorium serves as a flexible and versatile space for a myriad of events. It hosts school assemblies, theatrical performances, celebrations and gatherings, providing a platform for both educational and cultural activities.",
      images: auditoriumImages,
      icon: FaUniversity,
    },
  };

  /* =========================================================
     TABS
  ========================================================= */

  const tabs = [
    {
      id: "yoga",
      title: "Yoga",
      subtitle: "Wellbeing & Mindfulness",
      icon: FaLeaf,
    },
    {
      id: "music",
      title: "Music",
      subtitle: "Creativity & Expression",
      icon: FaMusic,
    },
    {
      id: "dance",
      title: "Dance",
      subtitle: "Movement & Expression",
      icon: FaChild,
    },
    {
      id: "amphitheatre",
      title: "Amphitheatre",
      subtitle: "Performances & Gatherings",
      icon: FaBuilding,
    },
    {
      id: "auditorium",
      title: "Auditorium",
      subtitle: "Events & Celebrations",
      icon: FaUniversity,
    },
  ];

  /* =========================================================
     HASH
  ========================================================= */

  useEffect(() => {
    const updateTabFromHash = () => {
      const hash = window.location.hash.replace("#", "").trim();
      if (hash && content[hash]) {
        setActiveTab(hash);
      }
    };

    updateTabFromHash();
    window.addEventListener("hashchange", updateTabFromHash);
    window.addEventListener("popstate", updateTabFromHash);
    return () => {
      window.removeEventListener("hashchange", updateTabFromHash);
      window.removeEventListener("popstate", updateTabFromHash);
    };
  }, []);

  /* =========================================================
     TAB CHANGE
  ========================================================= */

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    window.history.pushState(
      null,
      "",
      `/campus/arts-performance#${tabId}`
    );
  };

  const currentContent = content[activeTab];
  const ActiveIcon = currentContent.icon;

  return (
    <main className="bg-themeBg min-h-screen font-sans">

      <div className="pt-14 md:pt-16 px-4 md:px-8 lg:px-10 pb-20">

        <div className="max-w-7xl mx-auto">

          {/* =================================================
              PAGE TITLE
          ================================================= */}

          <div className="text-center mb-10">

            <p className="text-[#FDB913] text-xs md:text-sm font-bold uppercase tracking-[0.22em] mb-2">
              Campus Facilities
            </p>

            <h1 className="text-[#0D1D85] text-3xl md:text-4xl lg:text-5xl font-bold">
              Arts &amp; Performance
            </h1>

            <div className="flex justify-center items-center gap-2 mt-4">

              <span className="w-10 h-[3px] bg-[#FDB913] rounded-full" />

              <span className="w-2 h-2 bg-[#0D1D85] rounded-full" />

              <span className="w-10 h-[3px] bg-[#FDB913] rounded-full" />

            </div>

          </div>


          {/* =================================================
              MAIN CONTAINER
          ================================================= */}

          <div className="w-full bg-white border border-[#e3e7f2] rounded-[28px] shadow-[0_15px_50px_rgba(13,29,133,0.08)] overflow-hidden">

            <div className="flex flex-col lg:flex-row min-h-[600px]">


              {/* =================================================
                  LEFT SIDE
              ================================================= */}

              <aside className="w-full lg:w-[290px] lg:min-w-[290px] bg-gradient-to-b from-[#f8faff] to-[#f3f5fc] border-b lg:border-b-0 lg:border-r border-[#e3e7f2] p-5 md:p-6">

                {/* SIDEBAR TITLE */}

                <div className="px-1 mb-6">

                  <div className="flex items-center gap-2 mb-2">

                    <span className="w-8 h-[3px] bg-[#FDB913] rounded-full" />

                    <span className="text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-[#FDB913] font-bold">
                      Facilities
                    </span>

                  </div>

                  <h2 className="text-[#0D1D85] text-xl md:text-2xl font-bold">
                    Explore Our Facilities
                  </h2>

                  <p className="text-gray-500 text-xs md:text-sm mt-2 leading-relaxed">
                    Discover spaces designed for creativity,
                    expression and student development.
                  </p>

                </div>


                {/* =================================================
                    BUTTONS
                ================================================= */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">

                  {tabs.map((tab) => {

                    const Icon = tab.icon;
                    const isActive =
                      activeTab === tab.id;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          handleTabChange(tab.id)
                        }
                        className={`
                          group
                          relative
                          w-full
                          overflow-hidden
                          rounded-2xl
                          text-left
                          border
                          cursor-pointer
                          transition-all
                          duration-300
                          ease-out
                          ${
                            isActive
                              ? "bg-[#0D1D85] border-[#0D1D85] shadow-[0_12px_28px_rgba(13,29,133,0.22)]"
                              : "bg-white border-[#e1e5f2] hover:bg-[#edf2ff] hover:border-[#cbd6f7] hover:shadow-[0_10px_25px_rgba(13,29,133,0.10)] hover:-translate-y-1"
                          }
                        `}
                      >

                        {/* GOLD LEFT BAR */}

                        <span
                          className={`
                            absolute
                            left-0
                            top-0
                            bottom-0
                            w-[5px]
                            rounded-r-full
                            transition-all
                            duration-300
                            ${
                              isActive
                                ? "bg-[#FDB913]"
                                : "bg-transparent group-hover:bg-[#FDB913]"
                            }
                          `}
                        />


                        <div className="relative flex items-center gap-3 p-4">

  {/* ICON */}
  <div
    className={`
      w-11
      h-11
      rounded-xl
      flex
      items-center
      justify-center
      shrink-0
      transition-all
      duration-300
      ${
        isActive
          ? "bg-white/10 text-[#FDB913]"
          : "bg-[#edf1ff] text-[#0D1D85] group-hover:bg-white group-hover:scale-105"
      }
    `}
  >
    <Icon className="text-lg" />
  </div>

  {/* TEXT */}
  <div className="flex-1 min-w-0 pr-10">

    <h3
      className={`
        text-[17px]
        md:text-[18px]
        font-bold
        whitespace-nowrap
        transition-all
        duration-300
        ${
          isActive
            ? "text-white"
            : "text-[#0D1D85] group-hover:translate-x-1"
        }
      `}
    >
      {tab.title}
    </h3>

    <p
      className={`
        text-[12px]
        md:text-[13px]
        mt-1
        whitespace-nowrap
        transition-colors
        duration-300
        ${
          isActive
            ? "text-blue-100"
            : "text-gray-500"
        }
      `}
    >
      {tab.subtitle}
    </p>

  </div>

  {/* ARROW */}
  <div
    className={`
      absolute
      right-4
      top-1/2
      -translate-y-1/2
      w-7
      h-7
      rounded-full
      flex
      items-center
      justify-center
      transition-all
      duration-300
      ${
        isActive
          ? "bg-[#FDB913] text-[#0D1D85] opacity-100"
          : "bg-[#f4f6fc] text-[#0D1D85] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-white"
      }
    `}
  >
    <FaArrowRight className="text-[10px]" />
  </div>

</div>


                        {/* BOTTOM GOLD LINE */}

                        <span
                          className={`
                            absolute
                            bottom-0
                            left-0
                            h-[2px]
                            bg-[#FDB913]
                            transition-all
                            duration-500
                            ${
                              isActive
                                ? "w-full"
                                : "w-0 group-hover:w-full"
                            }
                          `}
                        />

                      </button>
                    );

                  })}

                </div>

              </aside>


              {/* =================================================
                  RIGHT SIDE
              ================================================= */}

              <section className="flex-1 min-w-0 bg-white p-5 md:p-8 lg:p-10">

                {/* TOP LABEL */}

                <div className="flex items-center gap-3 mb-5">

                  <span className="w-9 h-[3px] bg-[#FDB913] rounded-full" />

                  <span className="text-[#FDB913] text-[10px] md:text-xs font-bold uppercase tracking-[0.18em]">
                    Arts &amp; Performance Spaces
                  </span>

                </div>


                {/* =================================================
                    INFORMATION
                ================================================= */}

                <div
                  key={activeTab}
                  className="animate-[artsFade_0.4s_ease-out]"
                >

                  <div className="bg-[#f8faff] border border-[#e3e7f2] rounded-[24px] p-6 md:p-8 mb-8">

                    <div className="flex items-start gap-4">

                      {/* ICON */}

                      <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-[#0D1D85] text-[#FDB913] items-center justify-center shrink-0 shadow-md">
                        <ActiveIcon className="text-xl" />
                      </div>


                      {/* TITLE */}

                      <div>

                        <div className="flex items-center gap-2 mb-2">

                          <span className="w-7 h-[3px] bg-[#FDB913] rounded-full" />

                          <span className="text-[#FDB913] text-[10px] md:text-xs uppercase tracking-[0.16em] font-bold">
                            {currentContent.subtitle}
                          </span>

                        </div>

                        <h2 className="text-[#0D1D85] text-2xl md:text-3xl lg:text-4xl font-bold">
                          {currentContent.title}
                        </h2>

                      </div>

                    </div>


                    {/* DESCRIPTION */}

                    <p className="mt-6 text-gray-600 text-sm md:text-base lg:text-lg leading-7 md:leading-8">
                      {currentContent.text}
                    </p>

                  </div>


                  {/* =================================================
                      IMAGE TITLE
                  ================================================= */}

                  <div className="flex items-center justify-between mb-5">

                    <div>

                      

                    </div>

                    

                  </div>


                  {/* =================================================
                      CAROUSEL
                  ================================================= */}

                  <div className="relative overflow-hidden rounded-[26px] bg-white p-2 border border-[#e5e8f1] shadow-[0_14px_35px_rgba(13,29,133,0.10)]">

                    <CarouselCard
                      images={currentContent.images}
                      className="w-full h-[300px] md:h-[450px] lg:h-[520px] rounded-[20px]"
                    />

                  </div>

                </div>

              </section>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          ANIMATION
      ===================================================== */}

      <style jsx global>{`
        @keyframes artsFade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </main>
  );
}