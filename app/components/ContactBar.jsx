import { ArrowRight, ArrowRight2 } from "iconsax-react";
import React from "react";

export default function ContactBar() {
  return (
    <div className="w-full max-md:p-4 max-aboveIpadAir:p-10 aboveIpadAir:py-10 bg-themBlue ">
      <div className=" max-w-340 flex justify-between items-center mx-auto md:max-lg:gap-10">
        <div className=" text-themeBg font-semibold max-md:text-lg max-lg:text-[1.4rem] text-3xl">
          Contact Admissions Office Today
        </div>

        {/* Button  */}
        <a href="#getus" className=" px-10 py-3 text-themBlue! font-medium text-lg bg-themeOrangeColor! rounded-full max-md:text-sm max-md:px-6 shrink-0 flex gap-2 items-center">
          <div>Contact Us</div>
          <div className=" w-6 h-6 flex rounded-full bg-[#A07D3A] justify-center items-center shrink-0">
            <ArrowRight2 size={14} color="#0D1D85" />
          </div>
        </a>
      </div>
    </div>
  );
}
