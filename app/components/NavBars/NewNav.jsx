"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa";

function AdmissionMarquee() {
  const segment = (
    <div className="flex items-center shrink-0">
      <span className="text-base md:text-lg">
        <span className="font-bold">
          Admission for AY 2027-28 is now open!
        </span>{" "}
        Click on{" "}
        <Link
          href="/admission/register"
          className="font-bold underline hover:text-[#081561] transition-colors cursor-pointer px-1 py-0.5 rounded"
        >
          Apply now
        </Link>{" "}
        to proceed with Admission process
      </span>

      <span className="px-8 md:px-12 text-2xl opacity-50 select-none">•</span>
    </div>
  );

  return (
    <div className="ticker-container relative overflow-hidden bg-themeOrangeColor text-themBlue p-3 border-y border-themBlue/10 select-none">
      <style>{`
        @keyframes scrollTape {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        .ticker-track {
          display: flex;
          width: max-content;
          animation: scrollTape 35s linear infinite;
        }

        .ticker-container:hover .ticker-track,
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="ticker-track">
        {/* Set 1 */}
        <div className="flex items-center">
          {segment}
          {segment}
        </div>
        {/* Set 2 (Exact duplicate for seamless infinite 50% translation) */}
        <div className="flex items-center" aria-hidden="true">
          {segment}
          {segment}
        </div>
      </div>
    </div>
  );
}

export default function NewNav() {
  const router = useRouter();
  const pathname = usePathname();
  const isHomePage = pathname === "/" || pathname === "/main/home";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);

  const navRef = useRef(null);

  /* =========================================
     SOCIAL LINKS
  ========================================= */

  const socialLinks = [
    {
      id: 1,
      icon: <FaInstagram className="w-3.5 h-3.5 sm:w-5 sm:h-5" />,
      url: "https://www.instagram.com/npssing/",
      name: "Instagram",
    },
    {
      id: 2,
      icon: <FaYoutube className="w-3.5 h-3.5 sm:w-5 sm:h-5" />,
      url: "https://www.youtube.com/@npssing",
      name: "YouTube",
    },
    {
      id: 3,
      icon: <FaFacebookF className="w-3.5 h-3.5 sm:w-5 sm:h-5" />,
      url: "https://www.facebook.com/NationalPublicSchoolSinganayakanahalli/",
      name: "Facebook",
    },
  ];

  /* =========================================
     NAV HEIGHT
  ========================================= */

  useEffect(() => {
    if (!navRef.current) return;

    const updateNavHeight = () => {
      if (navRef.current) {
        const height = navRef.current.offsetHeight;

        document.documentElement.style.setProperty(
          "--nav-height",
          `${height}px`
        );
      }
    };

    updateNavHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateNavHeight();
    });

    resizeObserver.observe(navRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  /* =========================================
     CLOSE MOBILE MENU ON DESKTOP
  ========================================= */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
        setActiveMobileSubmenu(null);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* =========================================
     PREFETCH EVERY NAV DESTINATION
     The menu uses onClick + router.push instead of <Link>,
     so nothing gets Next.js's automatic viewport prefetch.
     Warming the cache for every route up front makes clicking
     any nav item feel instant instead of waiting on a fetch.
  ========================================= */

  useEffect(() => {
    const routes = new Set();

    NavData.forEach((item) => {
      if (item.link) routes.add(item.link.split("#")[0]);
      item.subItems?.forEach((subItem) => {
        if (subItem.link) routes.add(subItem.link.split("#")[0]);
      });
    });

    routes.forEach((route) => {
      if (route && !route.startsWith("http")) {
        router.prefetch(route);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* =========================================
     NAVIGATION DATA
  ========================================= */

  const NavData = [
    {
      title: "Home",
      link: "/",
    },

    /* =========================================
       ABOUT US
    ========================================= */

    {
      title: "About Us",
      link: "",
      subItems: [
        {
          title: "Overview",
          link: "/overview",
        },
        {
          title: "Mission & Vision",
          link: "/mission_vision",
        },
        {
          title: "Leadership",
          link: "/leadership",
        },
        {
          title: "Role of the Parent",
          link: "/parent_role",
        },
        {
          title: "Mandatory Public Disclosure",
          link: "/mandatory-disclosure",
        },
      ],
    },
    /* =========================================
       PROGRAMME
    ========================================= */

    {
      title: "Programme",
      link: "",
      subItems: [
        {
          title: "Scholastic",
          link: "/scholastic",
        },
        {
          title: "Co-Scholastic",
          link: "/co_scholastic",
        },

      ],
    },

    /* =========================================
       CAMPUS
    ========================================= */

    {
      title: "Campus",
      link: "",
      columns: 2,

      subItems: [
        {
          title: "Classrooms",
          link: "/campus/classrooms",
        },

        {
          title: "Laboratories",
          link: "/campus/labs",
        },

        {
          title: "Library",
          link: "/campus/library",
        },

        {
          title: "Sports & Clubs",
          link: "/campus/sports-clubs",
        },

        {
          title: "Audio Visual Rooms",
          link: "/campus/audio-visual",
        },

        /*
         * IMPORTANT:
         * Arts & Performance is a NORMAL link.
         * There is NO isDropdown here.
         */
        {
          title: "Arts & Performance",
          link: "/campus/arts-performance",
        },

        {
          title: "Transport & Safety",
          link: "/campus/transport-safety",
        },
      ],
    },


    /* =========================================
ADMISSIONS
========================================= */

    {
      title: "Admissions",
      link: "",
      subItems: [
        {
          title: "Admission Process",
          link: "/admission/process",
        },
        {
          title: "Registration",
          link: "/admission/register",
        },
      ],
    },

    /* =========================================
       ACHIEVEMENTS
    ========================================= */

    {
      title: "Achievements",
      link: "/Achievements",

      subItems: [
        {
          title: "Board Toppers",
          link: "/Achievements/board-toppers",
        },
        {
          title: "Olympiad Excellence",
          link: "/Achievements/olympiad-excellence",
        },
        {
          title: "Sports & Athletics",
          link: "/Achievements/sports-athletics",
        },
        {
          title: "Cultural and Literary Feats",
          link: "/Achievements/cultural-and-literary-feats",
        },
      ],
    },

    /* =========================================
       GALLERY
    ========================================= */

    {
      title: "Gallery",
      link: "",

      subItems: [
        {
          title: "AY 2026-27",
          link: "/gallery/ay/2026-27",
        },
        {
          title: "AY 2025-26",
          link: "/gallery/ay/2025-26",
        },
        {
          title: "AY 2024-25",
          link: "/gallery/ay/2024-25",
        },
        /*
{
  title: "AY 2023-24",
  link: "/gallery/ay/2023-24",
},
*/
      ],
    },

    /* =========================================
       MORE
    ========================================= */

    {
      title: "More",
      link: "",

      subItems: [
        {
          title: "Events",
          link: "/events",
        },
        {
          title: "Contact Us",
          link: "/contact",
        },
        {
          title: "FAQs",
          link: "/faqs",
        },
        {
          title: "Careers",
          link: "https://www.linkedin.com/in/national-public-school-singanayakanahalli-2765103b1/",
        },
      ],
    },

    /* =========================================
       APPLY NOW
    ========================================= */

    {
      title: "Apply Now",
      link: "/admission/register",
      isButton: true,
    },
  ];

  /* =========================================
     LINK CLICK
  ========================================= */

  const handleLinkClick = (link) => {
    if (!link) return;

    if (link.startsWith("http")) {
      window.open(link, "_blank");
    } else if (link.includes("#")) {
      const [path, hash] = link.split("#");

      if (pathname === path) {
        const element = document.getElementById(hash);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      } else {
        router.push(link);
      }
    } else {
      router.push(link);
    }

    setIsMobileMenuOpen(false);
    setActiveMobileSubmenu(null);
  };

  /* =========================================
     MOBILE SUBMENU
  ========================================= */

  const toggleMobileSubmenu = (index) => {
    setActiveMobileSubmenu(
      activeMobileSubmenu === index ? null : index
    );
  };

  /* =========================================
     RENDER
  ========================================= */

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <>
      {/* =====================================
          NAVBAR
      ====================================== */}

      <nav
        ref={navRef}
        className="sticky top-0 z-50 bg-white shadow-md font-sans"
      >
        {/* =====================================
            TOP BAR
        ====================================== */}

        <div className="w-full h-8 sm:h-10 bg-[#0D1D85] flex items-center justify-between px-2 sm:px-4 md:px-10 text-white overflow-hidden">
          <div className="flex items-center gap-1.5 sm:gap-4 md:gap-6 text-sm md:text-base font-medium shrink-0 whitespace-nowrap">
            <a
              href="tel:+919663931330"
              className="flex items-center gap-1 sm:gap-2 hover:text-gray-200 transition-colors shrink-0 whitespace-nowrap"
            >
              <FaPhoneAlt className="text-[10px] sm:text-sm shrink-0" />

              <span className="hidden sm:inline text-base md:text-lg">
                +91 96639 31330
              </span>

              <span className="sm:hidden text-[10px] leading-none">
                Call
              </span>
            </a>

            <span className="text-gray-400 text-[10px] sm:text-base select-none shrink-0">
              |
            </span>

            <a
              href="mailto:info@npssing.com"
              className="flex items-center gap-1 sm:gap-2 hover:text-gray-200 transition-colors shrink-0 whitespace-nowrap"
            >
              <FaEnvelope className="text-[10px] sm:text-sm shrink-0" />

              <span className="hidden sm:inline">
                info@npssing.com
              </span>

              <span className="sm:hidden text-[10px] leading-none">
                Email
              </span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-6 shrink-0 whitespace-nowrap">
            <div className="uppercase text-gray-200 text-[9.5px] sm:text-base tracking-tight sm:tracking-normal whitespace-nowrap shrink-0">
              Affiliation no. 831003
            </div>

            <div className="flex items-center gap-1.5 sm:gap-6 shrink-0">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 hover:scale-110 transition-all duration-200 flex items-center justify-center shrink-0"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================
            MAIN NAVIGATION
        ====================================== */}

        <div className="py-3 md:py-4 flex justify-between items-center px-4 lg:px-4 xl:px-6 2xl:px-10 bg-white">

          {/* =====================================
              LOGO
          ====================================== */}

          <div
            className="flex gap-2 sm:gap-3 items-center cursor-pointer select-none shrink-0"
            onClick={() => router.push("/")}
          >
            <img
              src="/assets/logo/logo.png"
              className="w-10 h-10 sm:w-12 sm:h-12 lg:w-11 lg:h-11 xl:w-14 xl:h-14 2xl:w-20 2xl:h-20 object-contain shrink-0"
              alt="logo"
            />

            <div className="text-[#0D1D85] uppercase leading-tight whitespace-nowrap">
              <div className="text-xs sm:text-sm lg:text-[0.85rem] xl:text-[1.05rem] 2xl:text-[1.6rem] font-semibold tracking-tight sm:tracking-normal">
                National Public School
              </div>

              <div className="text-sm sm:text-base lg:text-[0.98rem] xl:text-[1.2rem] 2xl:text-[1.8rem] font-bold tracking-tight sm:tracking-normal">
                Singanayakanahalli
              </div>
            </div>
          </div>

          {/* =====================================
              DESKTOP MENU
          ====================================== */}

          <div className="hidden lg:flex gap-2 lg:gap-2 xl:gap-3.5 2xl:gap-5 text-[13.5px] lg:text-[13.5px] xl:text-[15px] 2xl:text-[17px] font-medium text-gray-800 items-center shrink-0">

            {NavData.map((item, index) => {

              /* =================================
                 APPLY NOW
              ================================= */

              if (item.isButton) {
                if (isHomePage) return null;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() =>
                      handleLinkClick(item.link)
                    }

                    className="ml-1 xl:ml-2 shrink-0 px-3.5 py-2 xl:px-4 xl:py-2 2xl:px-5 2xl:py-2.5 text-xs xl:text-sm bg-[#0D1D85] text-white rounded-md font-bold tracking-wide cursor-pointer shadow-md transition-all duration-300 ease-in-out hover:bg-blue-900 hover:shadow-lg hover:-translate-y-1"

                  >
                    {item.title}
                  </button>
                );
              }

              /* =================================
                 NORMAL NAV ITEM
              ================================= */

              return (
                <div
                  key={index}
                  className="relative group py-2"
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0D1D85] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D1D85] focus-visible:ring-offset-2 rounded"
                    onClick={() => {
                      if (!item.subItems) {
                        handleLinkClick(item.link);
                      }
                    }}
                    aria-haspopup={
                      item.subItems ? "true" : undefined
                    }
                  >
                    {item.title}

                    {item.subItems && (
                      <FaChevronDown className="text-[10px]" />
                    )}
                  </button>

                  {/* =================================
                      DROPDOWN
                  ================================= */}

                  {item.subItems && (
                    <div
                      className={`absolute top-full bg-white shadow-xl rounded-b-md border-t-4 border-[#0D1D85] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50 before:absolute before:-top-2 before:left-0 before:right-0 before:h-2 before:content-[''] ${
                        item.align === "right" ||
                        item.title === "More" ||
                        item.title === "Gallery"
                          ? "right-0 left-auto"
                          : item.align === "center" || item.columns === 2
                          ? "left-1/2 -translate-x-1/2"
                          : "left-0"
                      } ${item.columns === 2
                          ? "w-[500px]"
                          : "w-56"
                        }`}
                    >
                      <div
                        className={`grid py-2 ${item.columns === 2
                            ? "grid-cols-2 gap-x-2"
                            : "grid-cols-1"
                          }`}
                      >
                        {item.subItems.map(
                          (subItem, subIndex) => (
                            <div
                              key={subIndex}
                              onClick={() =>
                                handleLinkClick(
                                  subItem.link
                                )
                              }
                              className="px-4 py-3 hover:bg-gray-50 hover:text-[#0D1D85] cursor-pointer text-[16px] border-b border-gray-50 last:border-none transition-colors"
                            >
                              {subItem.title}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* =====================================
              MOBILE HAMBURGER
          ====================================== */}

          <div className="lg:hidden">
            <button
              type="button"
              onClick={() =>
                setIsMobileMenuOpen(
                  !isMobileMenuOpen
                )
              }
              className="text-[#0D1D85] text-2xl p-1 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <FaTimes />
              ) : (
                <FaBars />
              )}
            </button>
          </div>
        </div>

        {/* =====================================
            MOBILE MENU
        ====================================== */}

        <div
          className={`
            lg:hidden
            bg-white
            border-t
            transition-all
            duration-300
            ease-in-out
            overflow-hidden
            ${isMobileMenuOpen
              ? "max-h-[80vh] opacity-100"
              : "max-h-0 opacity-0"
            }
          `}
        >
          <div className="flex flex-col px-6 py-4 overflow-y-auto max-h-[75vh]">

            {NavData.map((item, index) => {

              /* =================================
                 APPLY NOW
              ================================= */

              if (item.isButton) {
                if (isHomePage) return null;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() =>
                      handleLinkClick(item.link)
                    }
                    className="w-full mt-2 mb-4 px-5 py-3 bg-[#0D1D85] text-white rounded-md text-center font-bold shadow-md active:scale-95 transition-transform"
                  >
                    {item.title}
                  </button>
                );
              }

              return (
                <div
                  key={index}
                  className="border-b border-gray-100 last:border-none"
                >

                  {/* =================================
                      MOBILE MAIN ITEM
                  ================================= */}

                  <div
                    className="flex justify-between items-center py-3 text-[17px] md:text-[18px] text-gray-800 font-medium cursor-pointer"
                    onClick={() =>
                      item.subItems
                        ? toggleMobileSubmenu(index)
                        : handleLinkClick(item.link)
                    }
                  >
                    <span
                      className={
                        activeMobileSubmenu === index
                          ? "text-[#0D1D85]"
                          : ""
                      }
                    >
                      {item.title}
                    </span>

                    {item.subItems && (
                      <span className="text-xs text-gray-400">
                        {activeMobileSubmenu === index ? (
                          <FaChevronUp />
                        ) : (
                          <FaChevronDown />
                        )}
                      </span>
                    )}
                  </div>

                  {/* =================================
                      MOBILE SUBMENU
                  ================================= */}

                  {item.subItems && (
                    <div
                      className={`
                        bg-gray-50
                        overflow-hidden
                        transition-all
                        duration-300
                        ${activeMobileSubmenu === index
                          ? "max-h-[1000px]"
                          : "max-h-0"
                        }
                      `}
                    >
                      {item.subItems.map(
                        (subItem, subIndex) => (
                          <div
                            key={subIndex}
                            onClick={() =>
                              handleLinkClick(
                                subItem.link
                              )
                            }
                            className="
                              pl-6
                              py-3
                              text-[16px] md:text-[17px]
                              text-gray-600
                              hover:text-[#0D1D85]
                              cursor-pointer
                              border-l-2
                              border-transparent
                              hover:border-[#0D1D85]
                            "
                          >
                            {subItem.title}
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* =====================================
          ADMISSION MARQUEE
      ====================================== */}

      {pathname === "/" && <AdmissionMarquee />}
    </>
  );
}