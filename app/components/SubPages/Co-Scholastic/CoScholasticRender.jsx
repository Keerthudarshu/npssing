import React from "react";
import CoScholasticProgramme from "./CoScholasticProgramme";
import CoScCurriculumBeginning from "./CoScCurriculumBeginning";
import ArtEducation from "./ArtEducation";
import PublicSpeaking from "./PublicSpeaking";
import PhysicalEducation from "./PhysicalEductaion";
import YogaCo from "./YogaCo";
import DanceCo from "./DanceCo";
import CoCurricular from "./CoCurricular";
import SaturdaySports from "./SauturdaySports";
import LifeSkill from "./LifeSkill";
import NewsPaperInEducation from "./NewsPaperInEducation";

export default function CoScholasticRender() {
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
          Co-Scholastic
        </h2>
      </div>

      {/* Content  */}
      <div>
        <CoScholasticProgramme />
        <CoScCurriculumBeginning />
        <ArtEducation />
        <PublicSpeaking />
        <PhysicalEducation />
        <YogaCo />
        <DanceCo />
        <CoCurricular />
        <SaturdaySports />
        <NewsPaperInEducation />
        <LifeSkill />
      </div>
    </div>
  );
}
