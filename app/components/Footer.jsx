import React from "react";
import Link from "next/link";
import FAQRender from "./SubPages/FAQ/FAQRender";

export default function Footer() {
  return (
    <footer className="w-full">

      {/* =========================================
          FAQ SECTION
      ========================================== */}

      <FAQRender />

      {/* =========================================
          FOOTER BOTTOM
      ========================================== */}

      <div
        className="w-full bg-[#151515] py-10"
        id="footer"
      >
        <div className="max-w-[1200px] mx-auto px-4">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#888888] border-b border-white/10 pb-7">

            <div className="font-medium">
              Designed by{" "}
              <a
                href="https://wearestudios.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors duration-200"
              >
                WeAre Studios
              </a>
            </div>

          </div>

        </div>
      </div>

    </footer>
  );
}