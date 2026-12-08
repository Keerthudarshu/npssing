"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGraduationCap, FaArrowRight } from "react-icons/fa";

export default function FloatingApplyButton() {
  const pathname = usePathname();
  const isHomePage = pathname === "/" || pathname === "/main/home";

  // Only render on homepage
  if (!isHomePage) return null;

  // Hide on Sanity studio or admin routes if any
  if (pathname?.startsWith("/studio") || pathname?.startsWith("/admin")) return null;

  return (
    <aside
      aria-label="Sticky Apply Now"
      className="fixed left-0 top-[200px] sm:top-[38%] -translate-y-1/2 z-40 select-none pointer-events-auto"
    >
      <Link
        href="/admission/register"
        id="floating-sticky-apply-btn"
        aria-label="Apply Now for Admissions"
        title="Apply Now - Admission Open for AY 2027-28"
        
className="group relative flex items-center gap-2 bg-[#0D1D85] hover:bg-[#071257] text-white py-2 pl-2.5 pr-3 rounded-r-xl shadow-lg border-y-2 border-r-2 border-[#FFC233] transition-all duration-300 ease-in-out hover:translate-x-2 hover:shadow-blue-900/60 cursor-pointer"

      >
        {/* Subtle Pulse Animation Ring */}
        <span
          className="absolute -inset-0.5 rounded-r-2xl bg-[#FFC233] opacity-25 group-hover:opacity-40 animate-pulse pointer-events-none -z-10"
          aria-hidden="true"
        />

        {/* Icon Badge */}
        
<span className="p-1.5 bg-[#FFC233] text-[#0D1D85] rounded-lg flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-sm shrink-0">
  <FaGraduationCap className="text-sm" />
</span>


        {/* Text */}
<span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-in-out group-hover:max-w-28 group-hover:opacity-100 font-bold tracking-wide text-xs uppercase">
  Apply Now
</span>

        {/* Arrow Icon */}
        <FaArrowRight className="text-[10px] sm:text-xs text-[#FFC233] group-hover:translate-x-1 transition-transform duration-300 shrink-0" />
      </Link>
    </aside>
  );
}
