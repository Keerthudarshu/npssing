"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function ThankYouContent() {
  const router = useRouter();
  return (
    <div className="w-full relative bg-themeBg h-screen flex justify-center items-center px-4  ">
      {/* Bg image  */}
      <div className=" w-full h-full absolute inset-0 z-0">
        <img
          src="/assets/testibg.png"
          className=" w-full h-full object-cover"
        />
      </div>
      <div className=" w-full max-w-250 relative z-1 bg-themBlue flex flex-col justify-center items-center max-md:h-70 h-100 rounded-4xl">
        <div className=" text-[#F0F1FA] font-semibold text-4xl max-md:text-2xl">
          Thank You!
        </div>
        <div className=" mt-5 text-2xl text-[#F0F1FA] font- text-center max-md:text-[1rem]">
          Your enquiry has been successfully recorded in our system.
        </div>

        {/* Button  */}
        <div
          onClick={() => router.back()}
          className=" max-md:scale-[0.8] px-10 py-3 text-themBlue font-semibold mt-10 text-lg bg-themeOrangeColor rounded-4xl flex gap-2 items-center cursor-pointer"
        >
          <div>Back to Home</div>
        </div>
      </div>
    </div>
  );
}
