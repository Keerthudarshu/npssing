"use client";

import React from "react";

const sportsData = [
  {
    year: "Academic Year 2023 - 2025",

    items: [
      {
        subtitle:
          "Interschool basketball competition qualified for semifinals both girls as well as boys team",

        assets: [
          "/assets/hof/baskbl_img6_eagjtu.mp4",
          "/assets/hof/baskbl_img5_zw6z6k.mp4",
          "/assets/hof/baskbl_img4_jfgqf5.mp4",
          "/assets/hof/baskbl_img3_nl2z9k.mp4",
          "/assets/hof/baskbl_img2_l7mkot.mp4",
          "/assets/hof/baskbl_img1_yzdqy5.mp4",
          "/assets/hof/img1.webp",
          "/assets/hof/img2.webp",
          "/assets/hof/img3.webp",
          "/assets/hof/img4.webp",
        ],
      },
    ],
  },
];

export default function SportsAthletics() {
  return (
    <section className="w-full bg-white px-5 py-16 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Page Title */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-[#0D1D85] md:text-4xl">
            Sports & Athletics
          </h1>

          <p className="mt-3 text-gray-600">
            Celebrating our students' achievements in sports
            and athletics.
          </p>
        </div>

        {sportsData.map((yearData) => (
          <div
            key={yearData.year}
            className="mb-16"
          >
            {/* Academic Year */}
            <h2 className="mb-10 text-2xl md:text-3xl font-bold text-[#ffc038] uppercase tracking-wide">
              {yearData.year}
            </h2>

            {yearData.items.map((item) => (
              <div
                key={item.subtitle}
                className="mb-12"
              >
                {/* Subtitle */}
                <h3 className="text-[#333389] text-lg md:text-xl font-semibold mb-6 border-l-4 border-[#ffc038] pl-4 uppercase tracking-tight">
                  {item.subtitle}
                </h3>

                {/* Media Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                  {item.assets.map((src, index) => {
                    const isVideo =
                      /\.(mp4|webm|ogg)$/i.test(src);

                    return (
                      <div
                        key={`${src}-${index}`}
                        className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-64 bg-gray-100"
                      >
                        {isVideo ? (
                          <video
                            src={src}
                            controls
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={src}
                            alt={`${item.subtitle} - ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}

      </div>
    </section>
  );
}