"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp, FaGraduationCap, FaClipboardList, FaPhoneAlt } from "react-icons/fa";

const WHATSAPP_NUMBER = "918951964837";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello NPS Singanayakanahalli, I would like to enquire about admissions."
);
const PHONE_NUMBER = "+919663931330";

export default function FloatingActions() {
  const pathname = usePathname();

  // Hide floating action buttons on Sanity Studio CMS and Admin routes
  if (pathname?.startsWith("/studio") || pathname?.startsWith("/admin")) {
    return null;
  }
  const handleEnquiryClick = (e) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-enquiry-modal"));
    }
  };

  const actions = [
    {
      id: "enquiry",
      label: "Enquiry Form",
      href: "/#getus",
      onClick: handleEnquiryClick,
      bgColor: "bg-[#0D1D85] hover:bg-[#071257]",
      icon: <FaClipboardList className="text-sm sm:text-2xl text-white" />,
      external: false,
      pulse: false,
    },
    {
      id: "apply",
      label: "Apply Now",
      href: "/admission/register",
      bgColor: "bg-[#eea835] hover:bg-[#d99426]",
      icon: <FaGraduationCap className="text-sm sm:text-2xl text-white" />,
      external: false,
      pulse: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp Chat",
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
      bgColor: "bg-[#25D366] hover:bg-[#20ba59]",
      icon: <FaWhatsapp className="text-base sm:text-3xl text-white" />,
      external: true,
      pulse: true,
    },
    {
      id: "phone",
      label: "Call Us",
      href: `tel:${PHONE_NUMBER}`,
      bgColor: "bg-[#0D1D85] hover:bg-[#071257]",
      icon: <FaPhoneAlt className="text-xs sm:text-xl text-white" />,
      external: true,
      pulse: false,
    },
  ];

  return (
    <aside
      aria-label="Quick Actions"
      className="fixed top-1/2 -translate-y-1/2 right-1.5 sm:right-5 z-40 flex flex-col items-end gap-1.5 sm:gap-3.5 select-none"
    >
      {actions.map((action) => {
        const buttonContent = (
          <div className="group relative flex items-center justify-end">
            {/* Slide-out tooltip label on hover */}
            <span
              className="pointer-events-none absolute right-full mr-2 sm:mr-3 whitespace-nowrap rounded-lg bg-gray-900/90 px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium text-white shadow-xl backdrop-blur-sm opacity-0 translate-x-2 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:translate-x-0"
              role="tooltip"
            >
              {action.label}
              {/* Arrow notch */}
              <span className="absolute top-1/2 -right-1 -mt-1 h-2 w-2 rotate-45 bg-gray-900/90" />
            </span>

            {/* Circular Action Button */}
            <div
              className={`relative flex h-7 w-7 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-lg transition-all duration-300 ease-out transform group-hover:scale-110 group-active:scale-95 group-hover:shadow-2xl ${action.bgColor}`}
            >
              {/* Pulse effect for WhatsApp */}
              {action.pulse && (
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-35 pointer-events-none"
                  aria-hidden="true"
                />
              )}
              {action.icon}
            </div>
          </div>
        );

        return action.external ? (
          <a
            key={action.id}
            href={action.href}
            target={action.href.startsWith("tel:") ? undefined : "_blank"}
            rel={action.href.startsWith("tel:") ? undefined : "noopener noreferrer"}
            aria-label={action.label}
            title={action.label}
          >
            {buttonContent}
          </a>
        ) : (
          <Link
            key={action.id}
            href={action.href}
            onClick={action.onClick}
            aria-label={action.label}
            title={action.label}
          >
            {buttonContent}
          </Link>
        );
      })}
    </aside>
  );
}
