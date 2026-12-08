import React from "react";

export default function PageMainTitle({ title }) {
  return (
    <div className="bg-themeOrangeColor relative py-8">
      {/* --- Background Pattern --- */}
      <div
        className="absolute inset-0 z-0 opacity-100"
        style={{
          backgroundImage: "url('/assets/testibg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "400px",
          backgroundPosition: "top left",
        }}
      />

      <h2 className="text-[#0D1D85] text-3xl md:text-4xl underline underline-offset-8 decoration-2 z-10 relative font-bold text-center">
        {title}
      </h2>
    </div>
  );
}
