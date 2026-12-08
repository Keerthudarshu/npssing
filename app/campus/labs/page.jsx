import { SITE_URL } from "@/site.config";
import React from "react";
import FooterForHome from "@/app/components/main/home/FooterForHome";
import ScienceLab from "@/app/components/SubPages/Campus/ScienceLab";
import MathLab from "@/app/components/SubPages/Campus/MathLab";
import ComputerLab from "@/app/components/SubPages/Campus/ComputerLab";

export const metadata = {
  title: "Laboratories | NPS Singanayakanahalli",
  description:
    "Explore the Laboratories at NPS Singanayakanahalli including Science Lab, Mathematics Lab, and Computer Science Lab.",
  alternates: {
    canonical: `${SITE_URL}/campus/labs`,
  },
};

export default function LabsPage() {
  return (
    <div>
      <main className="bg-themeBg min-h-screen font-sans">
        {/* =========================================
            PAGE HEADING
        ========================================= */}
        <div className="pt-16 pb-6 px-4 md:px-10">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-[#FDB913] text-sm md:text-base font-bold uppercase tracking-[0.3em] mb-2">
              CAMPUS FACILITIES
            </p>

            <h1 className="text-[#0D1D85] text-4xl md:text-5xl font-bold">
              Laboratories
            </h1>

            {/* Decorative Divider */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="w-9 h-[3px] bg-[#FDB913] rounded-full" />
              <span className="w-2.5 h-2.5 bg-[#0D1D85] rounded-full" />
              <span className="w-9 h-[3px] bg-[#FDB913] rounded-full" />
            </div>
          </div>
        </div>

        {/* =========================================
            LABORATORIES: VERTICAL LAYOUT
            1. Science Laboratories first (Science Lab & Math Lab)
            2. Computer Lab as the last item
        ========================================= */}
        <div className="pb-16 flex flex-col gap-6 md:gap-8">
          <ScienceLab />
          <MathLab />
          <ComputerLab />
        </div>
      </main>

      <FooterForHome />
    </div>
  );
}