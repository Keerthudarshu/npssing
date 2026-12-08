import { useRouter } from "next/navigation";
import React from "react";

// Data for the achievement cards
const achievementData = [
  {
    id: 1,
    text: "Nso And Imo Winners, 2024–25",
    variant: "yellow",
    gridClass: "md:col-span-4",
  },
  {
    id: 2,
    text: "Science & Math Olympiad Achievers.",
    variant: "yellow",
    gridClass: "md:col-span-4",
  },
  {
    id: 3,
    text: "Inter-School Competitions Goonj 2023 Science Walk.",
    variant: "white",
    gridClass: "md:col-span-4",
  },
  {
    id: 4,
    text: "State And National Level Spelling Bee Winners, 2022–23.",
    variant: "yellow",
    // This item spans 2 columns on medium screens and up based on the design
    gridClass: "md:col-span-6",
  },
  {
    id: 5,
    text: "Semi-Finalists in Inter-School Basketball Competition.",
    variant: "white",
    gridClass: "md:col-span-6",
  },
];

// Reusable Card Sub-component
const AchievementCard = ({ text, variant, gridClass = "" }) => {
  // Define styles based on variant
  const bgStyles =
    variant === "yellow"
      ? "bg-[#FFC233] text-[#0D1D85]"
      : "bg-white text-[#0D1D85]";

  return (
    <div
      className={`${bgStyles} ${gridClass} rounded-3xl p-6 flex flex-col items-start gap-4 shadow-sm transition-transform hover:-translate-y-1 z-1 relative`}
    >
      {/* Trophy Icon Circle */}
      <div className="bg-[#0D1D85] w-12 h-12 rounded-full flex items-center justify-center shrink-0">
        <img
          src="/assets/icons/trophy.png"
          className=" w-5 h-5 object-contain"
        />
      </div>
      {/* Text */}
      <p className="font-semibold text-base lg:text-sm leading-tight pr-4">
        {text}
      </p>
    </div>
  );
};

// Main Section Component
export default function HighAchievers() {
  const router = useRouter();

  return (
    // Main container with light background (matches the image background color)
    // Note: If you have the specific "doodle" pattern background image, add it here via CSS/Tailwind.
    <section
      className="bg-themeBg py-16 px-6 lg:px-20 overflow-hidden relative"
      id="achievers"
    >
      {/* --- Background Pattern --- */}
      <div
        className="absolute inset-0 z-0 opacity-20" // Reduced opacity for subtle effect
        style={{
          backgroundImage: "url('/assets/testibg.png')",
          backgroundRepeat: "repeat", // Enables tiling
          backgroundSize: "400px", // Adjust this value to make the doodles bigger/smaller
          backgroundPosition: "top left",
        }}
      />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-12">
        {/* Left Column: Heading */}
        <div className="w-full lg:w-[35%] shrink-0">
          <h2 className="text-[#0D1D85] text-3xl md:text-3xl font-bold leading-[1.2] relative z-1">
            High Achievers in Regional, State & National Level Competitions
          </h2>

          <button
            onClick={() => router.push("/Achievements/olympiad-excellence")}
            className="bg-[#E6E9F5] text-[#0D1D85] px-6 py-2 rounded-xl font-medium hover:bg-[#dce0f0] transition-colors shadow-sm cursor-pointer mt-10 z-2 relative"
          >
            View all
          </button>
        </div>

        {/* Right Column: Card Grid */}
        {/* We use a 3-column grid layout for tablets/desktops to match the design structure */}
        <div className="w-full lg:w-[65%] grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {achievementData.map((item) => (
            <AchievementCard
              key={item.id}
              text={item.text}
              variant={item.variant}
              gridClass={item.gridClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
