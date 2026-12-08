"use client";
import React from "react";
import { motion } from "framer-motion";

export default function WhyChoose() {
  // Data for the cards to make editing easy
  const features = [
    // { text: "Best-in-class learning facilities", variant: "white" },
    // { text: "Global-standard sports infrastructure", variant: "yellow" },
    // { text: "Holistic student development", variant: "white" },
    // { text: "Safe & Conducive environment", variant: "yellow" },
    // { text: "Experienced Faculty", variant: "white" },
    // { text: "CBSE Curriculum with Innovation", variant: "yellow" },

    { text: "3 Acres of Space to Learn, Play & Grow ", variant: "white" },
    { text: "A Better Student–Teacher Ratio, More Personal Attention", variant: "yellow" },
    { text: "Consistently Strong Board Examination Results ", variant: "white" },
    { text: "Easy & Convenient Bus Connectivity ", variant: "yellow" },
    
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delays each card by 0.2s
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="bg-[#0D1D85] py-16 px-6 lg:px-20 relative" id="chooseUs">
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
      <div className="max-w-300 mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-[#F4F5FF] text-3xl md:text-3xl font-medium text-center mb-12"
        >
          Why choose NPS Singanayakanahalli ?
        </motion.h2>

        {/* Grid Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.03 }} // Slight zoom on hover
              className={`
                rounded-2xl p-4 flex items-center justify-center text-center shadow-lg min-h-[70px] cursor-default
                ${
                  feature.variant === "yellow"
                    ? "bg-[#FFC233] text-[#0D1D85]" // Yellow Card Style
                    : "bg-[#F5F7FF] text-[#0D1D85]" // White Card Style
                }
              `}
            >
              <p className="text-lg md:text-xl font-medium leading-tight">
                {feature.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
