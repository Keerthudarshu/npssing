import { useRouter } from "next/navigation";
import React from "react";

export default function ToppersSection() {
  const router = useRouter();
  return (
    <div className="bg-themeBg py-16 px-6 md:px-16 flex items-center justify-center relative">
      {/* --- Background Pattern --- */}
      <div
        className="absolute inset-0 z-0 opacity-" // Reduced opacity for subtle effect
        style={{
          backgroundImage: "url('/assets/testibg.png')",
          backgroundRepeat: "repeat", // Enables tiling
          backgroundSize: "400px", // Adjust this value to make the doodles bigger/smaller
          backgroundPosition: "top left",
        }}
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-20 aboveIpadAir:grid aboveIpadAir:grid-cols-12 relative z-4 ">
        {/* --- Left Side: Text Content --- */}
        <div className="flex-1 text-center md:text-left aboveIpadAir:col-span-5">
          <h2 className="text-[#0D1D85] text-3xl md:text-4xl font-bold leading-tight mb-4">
            Congratulations to Our Grade X – XII Toppers and Achievers
          </h2>
          <p className="text-[#0D1D85] text-lg md:text-xl font-medium mb-8">
            On their excellent performance in AISSE & AISSCE examinations.
          </p>
          <button
            onClick={() => router.push("/Achievements/board-toppers")}
            className="bg-[#E6E9F5] text-[#0D1D85] px-6 py-2 rounded-xl font-medium hover:bg-[#dce0f0] transition-colors shadow-sm cursor-pointer z-4 relative"
          >
            View
          </button>
        </div>

        {/* --- Right Side: Image --- */}
        <div className="flex-  aboveIpadAir:col-span-5">
          <div className="rounded-4xl overflow-hidden shadow-xl w-full h-60 border-2 bg-[#fff9e4]">
            <img
              src="/assets/home/NPS-AISSCE-Results-insta1_egwrqi.png" // Replace with your actual image path
              alt="Students playing basketball"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
