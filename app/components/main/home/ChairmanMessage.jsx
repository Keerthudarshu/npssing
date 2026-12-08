import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ChairmanMessage() {
  return (
    <div className="relative w-full py-16 px-4 md:px-16 flex justify-center items-center overflow-hidden bg-[#0D1D85]">
      
      {/* --- Background Pattern --- */}
      <div
        className="absolute inset-0 z-0 opacity-20" // Reduced opacity for subtle effect
        style={{
          backgroundImage: "url('/assets/testibg.png')",
          backgroundRepeat: "repeat", // Enables tiling
          backgroundSize: "400px",    // Adjust this value to make the doodles bigger/smaller
          backgroundPosition: "top left",
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-30 max-w-7xl mx-auto">
        
        {/* --- Left Side: Image Profile --- */}
        <div className="relative shrink-0 mt-8 md:mt-0">
          
          {/* Top-Left Yellow Accent Decoration */}
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#FFC629] rounded-4xl -z-10"></div>
          
          {/* Bottom-Right Yellow Accent Decoration */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#FFC629] rounded-4xl -z-10"></div>

          {/* Profile Image */}
          <div className="relative w-[280px] h-80 md:w-[250px] md:h-[300px] bg-gray-300 rounded-4xl overflow-hidden shadow-2xl">
            <Image
              src="/assets/home/professor.jpg"
              alt="Dr. K. P. Gopalkrishna"
              fill
              sizes="(max-width: 768px) 280px, 250px"
              className="object-cover"
            />
          </div>
        </div>

        {/* --- Right Side: Content --- */}
        <div className="text-white flex flex-col gap-6 text-center md:text-left">
          
          <div>
            <h2 className="text-[#FFC629] text-2xl md:text-3xl font-bold inline-block border-b-2 border-[#FFC629] pb-1 mb-4">
              Message From The Chairman and Founder
            </h2>
            <h3 className="text-xl md:text-2xl font-bold tracking-wide">
              Dr. K. P. Gopalkrishna
            </h3>
            <p className="text-gray-300 font-medium text-sm md:text-base mt-1">
              Chairman and Founder – TISB, NAFL & NPS Institutions
            </p>
          </div>

          <div className="space-y-4 text-gray-200 text-sm md:text-[1.05rem] leading-relaxed max-w-2xl font-light">
            <p>
              The Contemporary world’s attention is focused on education as an
              instrument for Nation development. One of the key factors
              determining the progress a country can make is the quality of
              human capital produced by any nation.
            </p>
            <p>
              Few things have greater importance to parents than the education of
              their children. Every parent looks for academic excellence, good
              values, and discipline for their children. Choosing the right
              school for them is therefore a crucial decision.
            </p>

            <div className="pt-2 flex justify-center md:justify-start">
              <Link
                href="/leadership"
                className="inline-flex items-center gap-2 bg-[#FFC629] text-[#0D1D85] font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-all duration-300 shadow-md group text-sm md:text-base cursor-pointer"
              >
                <span>Read More</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}