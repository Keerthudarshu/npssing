"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
} from "react-icons/fa";

import PageMainTitle from "../common/PageMainTitle";

// ==================================================
// Helper Function
// ==================================================

const isVideo = (url) => {
  return /\.(mp4|webm|ogg)$/i.test(url);
};

// ==================================================
// Achievement Grid
// ==================================================

const AchievementGrid = ({
  subtitle,
  assets,
  startIndex,
  onAssetClick,
  addBg = false,
}) => {
  return (
    <div className="mb-12 last:mb-0">
      {/* Subtitle */}
      <h4 className="text-[#333389] text-lg md:text-xl font-semibold mb-6 border-l-4 border-[#ffc038] pl-4 uppercase tracking-tight">
        {subtitle}
      </h4>

      {/* Assets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {assets.map((src, index) => {
          const video = isVideo(src);
          const globalIndex = startIndex + index;

          return (
            <div
              key={`${src}-${index}`}
              onClick={() => onAssetClick(globalIndex)}
              className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-64"
              style={{
                backgroundColor: addBg ? "#333389" : "#f3f4f6",
              }}
            >
              {video ? (
                <div className="w-full h-full relative">
                  <video
                    src={src}
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                    preload="metadata"
                    onMouseEnter={(e) => {
                      e.currentTarget.play().catch(() => {});
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.pause();
                      e.currentTarget.currentTime = 0;
                    }}
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                    <div className="bg-white/80 rounded-full p-4 shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                      <FaPlay className="text-[#0D1D85] text-xl ml-1" />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={src}
                    alt={`${subtitle} - ${index + 1}`}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    style={{
                      objectFit: addBg ? "contain" : "cover",
                    }}
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-semibold bg-black/50 px-3 py-1 rounded-full text-sm">
                      View
                    </span>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ==================================================
// Lightbox
// ==================================================

const Lightbox = ({
  allAssets,
  initialIndex,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] =
    useState(initialIndex);

  // --------------------------------------------------
  // Next
  // --------------------------------------------------

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => {
      if (allAssets.length === 0) {
        return 0;
      }

      return (prev + 1) % allAssets.length;
    });
  }, [allAssets.length]);

  // --------------------------------------------------
  // Previous
  // --------------------------------------------------

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => {
      if (allAssets.length === 0) {
        return 0;
      }

      return (
        (prev - 1 + allAssets.length) %
        allAssets.length
      );
    });
  }, [allAssets.length]);

  // --------------------------------------------------
  // Keyboard Controls
  // --------------------------------------------------

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }

      if (e.key === "ArrowRight") {
        handleNext();
      }

      if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = "auto";
    };
  }, [
    handleNext,
    handlePrev,
    onClose,
  ]);

  // --------------------------------------------------
  // Current Asset
  // --------------------------------------------------

  const currentAsset =
    allAssets[currentIndex];

  if (!currentAsset) {
    return null;
  }

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white p-2 z-50"
        aria-label="Close"
      >
        <FaTimes size={28} />
      </button>

      {/* Previous Button */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 z-50 hidden md:block"
        aria-label="Previous"
      >
        <FaChevronLeft size={36} />
      </button>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 z-50 hidden md:block"
        aria-label="Next"
      >
        <FaChevronRight size={36} />
      </button>

      {/* Background */}
      <div
        className="relative w-full h-full flex flex-col items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Media */}
        <div
          className="relative max-w-7xl max-h-[85vh] flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {isVideo(currentAsset.src) ? (
            <video
              src={currentAsset.src}
              controls
              autoPlay
              playsInline
              className="max-w-full max-h-[80vh] rounded shadow-2xl"
            />
          ) : (
            <img
              src={currentAsset.src}
              alt={currentAsset.category}
              className="max-w-full max-h-[80vh] object-contain rounded shadow-2xl"
            />
          )}
        </div>

        {/* Category */}
        <div className="mt-4 text-center text-white">
          <p className="font-semibold text-lg">
            {currentAsset.category}
          </p>

          <p className="text-white/60 text-sm">
            {currentIndex + 1} / {allAssets.length}
          </p>
        </div>
      </div>
    </div>
  );
};

// ==================================================
// Main Achievements Component
// ==================================================

export default function Achievements() {
  // ==================================================
  // Achievement Data
  // ==================================================

  const sections = [
    // ==================================================
    // BOARD TOPPERS
    // ==================================================

    {
      id: "board-toppers",
      mainTitle: "Board Toppers",
      academicYear: "",
      isArchive: true,

      archiveGroups: [
        {
          year: "Academic Year 2025 - 2026",
    items: [
      {
        subtitle: "Grade XII Achievers",
        assets: [
          "/assets/hof/GRADE XII -25-26.webp",
        ],
      },
      {
        subtitle: "Grade X Achievers",
        assets: [
          "/assets/hof/GR-X 25-26.webp",
          "/assets/hof/XII -25-26TOPPER.webp",
        ],
      },
    ],
  },

  {
          year: "Academic Year 2024 - 2025",

          items: [
            {
              subtitle: "Grade XII Achievers",

              assets: [
                "/assets/hof/GRADE XII -24-25.webp",
              ],
            },

            {
              subtitle: "Grade X Achievers",

              assets: [
                "/assets/hof/GR-X 24-25.webp",
                "/assets/hof/XII -24-25TOPPER.webp",
              ],
            },
          ],
        },

        {
          year: "Academic Year 2023 - 2024",

          items: [
            {
              subtitle: "Grade XII Achievers",

              assets: [
                "/assets/hof/GR-X 23-24.webp",
              ],
            },

            {
              subtitle: "Grade X Achievers",

              assets: [
                "/assets/hof/GR-XII-23-24.webp",
              ],
            },
          ],
        },

        {
          year: "Academic Year 2022 - 2023",

          items: [
            {
              subtitle: "Grade XII Achievers",

              assets: [
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997033/hofF_img1_cobzjy.png",
              ],
            },

            {
              subtitle: "Grade X Achievers",

              assets: [
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997032/hofF_img2_zahaxb.jpg",
              ],
            },
          ],
        },
      ],
    },

    // ==================================================
    // OLYMPIAD
    // ==================================================

    {
      id: "olympiad",
      mainTitle:
        "Olympiad Excellence & Other Achievements",
      academicYear: "",
      isArchive: true,

      archiveGroups: [
        // --------------------------------------------------
        // 2024 - 2025
        // --------------------------------------------------

        {
          year: "Academic Year 2024 - 2025",

          items: [
            {
              subtitle: "Math Olympiad Achievers",

              assets: [
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997595/hofF_img19_efukrl.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997595/hofF_img18_qfzwq5.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997595/hofF_img16_pbnfhk.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997596/hofF_img17_pejsbc.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997597/hofF_img13_wmjhkl.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997599/hofF_img12_nqxmh9.jpg",
              ],
            },

            {
              subtitle: "Science Olympiad",

              assets: [
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997597/hofF_img14_fojnus.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997597/hofF_img15_athpma.jpg",
              ],
            },

            {
              subtitle: "NSO AND IMO WINNERS 2024-25",

              assets: [
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764996556/nso_imo_img5_esyfmo.png",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764996556/nso_imo_img6_md8xkh.png",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764996556/nso_imo_img4_kd6tll.png",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764996557/nso_imo_img3_uqsddc.png",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764996558/nso_imo_img1_nestzl.png",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764996559/nso_imo_img2_cvaopf.png",
              ],
            },
          ],
        },

        // --------------------------------------------------
        // 2023 - 2024
        // --------------------------------------------------

        {
          year: "Academic Year 2026 - 2027",

          items: [
            {
              subtitle:
                "INTER-SCHOOL COMPETITIONS GOONJ 2023-SCIENCE WALK",

              assets: [
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997370/hofF_img9_ppzhdq.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997370/hofF_img10_usawui.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997371/hofF_img8_bqajfx.jpg",
              ],
            },

            {
              subtitle: "CBSE – IT WORKSHOP",

              assets: [
                "/assets/cbse/cbse1.png",
                "/assets/cbse/cbse2.png",
                "/assets/cbse/cbse3.png",
                "/assets/cbse/cbse4.png",
                "/assets/cbse/cbse5.png",

                // "https://res.cloudinary.com/djwbvokes/image/upload/v1764997273/hofF_img6_isaz2w.jpg",
              ],
            },
          ],
        },

        // --------------------------------------------------
        // 2022 - 2023
        // --------------------------------------------------

        {
          year: "Academic Year 2025 - 2026",

          items: [
            {
              subtitle:
                "SPELL BEE WINNERS 2025-26 STATE AND NATIONAL LEVEL",

              assets: [
                "https://res.cloudinary.com/deql01hyd/image/upload/v1791089249/WhatsApp_Image_2026-06-22_at_8.50.34_AM.jpg",
                "https://res.cloudinary.com/deql01hyd/image/upload/v1791089249/1.jpg",
                "https://res.cloudinary.com/deql01hyd/image/upload/v1791089248/WhatsApp_Image_2026-06-22_at_8.51.09_AM.jpg"
              ],
            },

            {
              subtitle:
                "INDEPENDENCE DAY Competitions- Fancy dress competition for grades 1 and 2 Winners",

              assets: [
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997273/hofF_img6_isaz2w.jpg",
                "https://res.cloudinary.com/djwbvokes/image/upload/v1764997273/hofF_img7_ig8at4.jpg",
              ],
            },
          ],
        },
      ],
    },

    // ==================================================
    // SPORTS
    // ==================================================

    {
      id: "sports",
      mainTitle: "Sports & Athletics",
      academicYear: "Academic Year 2023 - 2025",
      isArchive: false,

      items: [
        {
          subtitle:
            "Interschool basketball competition qualified for semifinals both girls as well as boys team",

          assets: [
            "/assets/hof/baskbl_img6_eagjtu.mp4",
            "/assets/hof/baskbl_img5_zw6z6k.mp4",
            "/assets/hof/baskbl_img4_jfgqf5.mp4",
            "/assets/hof/baskbl_img3_nl2z9k.mp4",
            "/assets/hof/baskbl_img2_l7mkot.mp4",
            "/assets/hof/baskbl_img1_yzdqy5.mp4",
            "/assets/hof/img1.webp",
            "/assets/hof/img2.webp",
            "/assets/hof/img3.webp",
            "/assets/hof/img4.webp",
          ],
        },
      ],
    },
  ];

  // ==================================================
  // Flatten All Assets
  // ==================================================

  const flatAssets = useMemo(() => {
    const all = [];

    sections.forEach((section) => {
      if (section.isArchive) {
        section.archiveGroups.forEach((group) => {
          group.items.forEach((item) => {
            item.assets.forEach((src) => {
              all.push({
                src,
                category: item.subtitle,
              });
            });
          });
        });
      } else {
        section.items.forEach((item) => {
          item.assets.forEach((src) => {
            all.push({
              src,
              category: item.subtitle,
            });
          });
        });
      }
    });

    return all;
  }, []);

  // ==================================================
  // Lightbox State
  // ==================================================

  const [lightboxIndex, setLightboxIndex] =
    useState(null);

  // ==================================================
  // Get Global Index
  // ==================================================

  const getGlobalIndex = useCallback(
    (src) => {
      return flatAssets.findIndex(
        (asset) => asset.src === src
      );
    },
    [flatAssets]
  );

  // ==================================================
  // Render
  // ==================================================

  return (
    <div className="bg-white min-h-screen">
      {/* Page Title */}

      <PageMainTitle title="Achievements" />

      {/* Main Content */}

      <div className="py-12 px-4 md:px-10 space-y-24 scroll-smooth">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="max-w-7xl mx-auto pt-10 scroll-mt-32"
          >
            {/* ==================================================
                Section Header
            ================================================== */}

            <div className="mb-14 text-left">
              <h2 className="text-[#0D1D85] text-3xl md:text-5xl font-black mb-3 tracking-tight leading-tight">
                {section.mainTitle}
              </h2>

              {section.academicYear && (
                <p className="text-[#ffc038] font-extrabold text-lg md:text-xl uppercase tracking-widest pl-1">
                  {section.academicYear}
                </p>
              )}

              <div className="h-[4px] w-24 bg-[#ffc038] mt-6 rounded-full" />
            </div>

            {/* ==================================================
                Content
            ================================================== */}

            <div className="space-y-20">
              {section.isArchive
                ? section.archiveGroups.map(
                    (group) => (
                      <div
                        key={group.year}
                        className="pt-10 first:pt-0"
                      >
                        {/* Academic Year */}

                        <p className="text-[#ffc038] font-extrabold text-lg md:text-xl uppercase tracking-widest mb-10 pl-1">
                          {group.year}
                        </p>

                        {/* Achievement Items */}

                        {group.items.map(
                          (item) => (
                            <AchievementGrid
                              key={item.subtitle}
                              subtitle={item.subtitle}
                              assets={item.assets}
                              startIndex={getGlobalIndex(
                                item.assets[0]
                              )}
                              onAssetClick={(index) =>
                                setLightboxIndex(
                                  index
                                )
                              }
                            />
                          )
                        )}
                      </div>
                    )
                  )
                : section.items.map(
                    (item) => (
                      <AchievementGrid
                        key={item.subtitle}
                        subtitle={item.subtitle}
                        assets={item.assets}
                        startIndex={getGlobalIndex(
                          item.assets[0]
                        )}
                        onAssetClick={(index) =>
                          setLightboxIndex(index)
                        }
                      />
                    )
                  )}
            </div>
          </section>
        ))}
      </div>

      {/* ==================================================
          Lightbox
      ================================================== */}

      {lightboxIndex !== null && (
        <Lightbox
          allAssets={flatAssets}
          initialIndex={lightboxIndex}
          onClose={() =>
            setLightboxIndex(null)
          }
        />
      )}
    </div>
  );
}