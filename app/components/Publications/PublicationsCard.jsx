import React from "react";

export default function PublicationsCard({ name, parentOf, grade, message }) {
  return (
    <div className="bg-white rounded-[32px] p-5 h-full flex flex-col gap-4 shadow-sm max-w-100 max-md:min-h-80">
      {/* Top Section: Profile Info */}
      <div className="flex flex-col px-2 pt-2">
        <h3 className="text-[#0D1D85] text-xl font-bold leading-tight">
          {name}
        </h3>
        <p className="text-[#4A4F6B] text-base font-normal mt-0.5">
          {parentOf}
        </p>
        <p className="text-[#4A4F6B] text-sm italic font-light">{grade}</p>
      </div>

      {/* Bottom Section: Yellow Message Box */}
      {/* flex-grow ensures this box fills available space if used in a grid */}
      <div className="bg-[#FFCE5C] rounded-3xl p-6 text-[#0D1D85] text-[15px] font-medium leading-relaxed flex-grow">
        {/* We add quotes strictly for visual style if they aren't in the data */}
        "{message}"
      </div>
    </div>
  );
}
