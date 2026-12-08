import React from "react";
import ScholasticProgramme from "./ScholasticProgramme";
import Curriculum from "./CurriculumBeginning";
import PrimaryYears from "./PrimaryYears";
import MiddleYears from "./MiddleYears";
import SecondarySeniorYears from "./SecondaryYears";

export default function ScholasticRender() {
  return (
    <div className="bg-themeBg min-h-screen">
      {/* --- Header --- */}
      <div className="bg-themeOrangeColor relative py-8">
        {/* --- Background Pattern --- */}
        <div
          className="absolute inset-0 z-0 opacity-80"
          style={{
            backgroundImage: "url('/assets/testibg.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "400px",
            backgroundPosition: "top left",
          }}
        />

        <h2 className="text-[#0D1D85] text-3xl md:text-4xl underline underline-offset-8 decoration-2 z-10 relative font-bold text-center">
          Scholastic
        </h2>
      </div>

      {/* Content  */}
      <div>
        <ScholasticProgramme />
        <Curriculum />
        <PrimaryYears />
        <MiddleYears />
        <SecondarySeniorYears />
      </div>
    </div>
  );
}
