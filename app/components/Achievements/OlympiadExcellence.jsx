
"use client";

import React from "react";

const olympiadData = [
  {
    year: "Academic Year 2025 - 2026",
    items: [
      {
        subtitle: "Math Olympiad Achievers",
        assets: [
          "/assets/mathsolympiad/mathsolympiad1.jpg",
          // nps-master\public\assets\mathsolympiad\mathsolympiad1.jpg
          "/assets/mathsolympiad/mathsolympiad2.jpg",
          "/assets/mathsolympiad/mathsolympiad3.jpg",
          "/assets/mathsolympiad/mathsolympiad4.jpg",
          "/assets/mathsolympiad/mathsolympiad5.jpg",
          // "/assets/spellbee/spellbee1.jpeg",
          // "https://res.cloudinary.com/deql01hyd/image/upload/v1791089249/WhatsApp_Image_2026-06-22_at_8.50.34_AM.jpg",
          // "https://res.cloudinary.com/deql01hyd/image/upload/v1791089249/1.jpg",

          // "https://res.cloudinary.com/deql01hyd/image/upload/v1791089248/WhatsApp_Image_2026-06-22_at_8.51.09_AM.jpg",
          /*"https://res.cloudinary.com/djwbvokes/image/upload/v1764997595/hofF_img19_efukrl.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997595/hofF_img18_qfzwq5.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997595/hofF_img16_pbnfhk.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997596/hofF_img17_pejsbc.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997597/hofF_img13_wmjhkl.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997599/hofF_img12_nqxmh9.jpg",*/
        ],
      },
      {
        subtitle: "Science Olympiad",
        assets: [
          "/assets/scienceolympiad/scienceolympiad1.jpg",
          "/assets/scienceolympiad/scienceolympiad2.jpg",
          "/assets/scienceolympiad/scienceolympiad3.jpg",
          "/assets/scienceolympiad/scienceolympiad4.jpg",
          "/assets/scienceolympiad/scienceolympiad5.jpg",

          /*"https://res.cloudinary.com/djwbvokes/image/upload/v1764997597/hofF_img14_fojnus.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997597/hofF_img15_athpma.jpg",*/
        ],
      },
      {
        subtitle: "NSO AND IMO WINNERS 2024-25",
        assets: [
          "/assets/olympiad/olympiad1.jpg",
          "/assets/olympiad/olympiad2.jpg",
        ],
      },
    ],
  },
  {
    year: "Academic Year 2026 - 2027",
    items: [
      {
        subtitle: "INTER-SCHOOL COMPETITIONS GOONJ 2023-SCIENCE WALK",
        assets: [
          "/assets/interschool/interschool1.jpeg",
          "/assets/interschool/interschool2.jpeg",
          "/assets/interschool/interschool3.jpeg",

          /*"https://res.cloudinary.com/djwbvokes/image/upload/v1764997370/hofF_img9_ppzhdq.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997370/hofF_img10_usawui.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997371/hofF_img8_bqajfx.jpg",*/
        ],
      },
      {
        subtitle: "CBSE – IT WORKSHOP",
        assets: [
          "/assets/cbse/cbse1.png",
          "/assets/cbse/cbse2.png",
          "/assets/cbse/cbse3.png",
          "/assets/cbse/cbse4.png",
          "/assets/cbse/cbse5.png",
          // "https://res.cloudinary.com/djwbvokes/image/upload/v1764997273/hofF_img6_isaz2w.jpg",
        ],
      },
    ],
  },
  {
    year: "Academic Year 2025- 2026",
    items: [
      {
        subtitle: "SPELL BEE WINNERS 2025-26 STATE AND NATIONAL LEVEL",
        assets: [
          "/assets/spellbee/spellbee1.jpeg",
          "/assets/spellbee/spellbee2.jpeg",
          "/assets/spellbee/spellbee8.jpg",
          "/assets/spellbee/spellbee9.jpg",
          "/assets/spellbee/spellbee10.jpg",
          "/assets/spellbee/spellbee11.jpg",
          "/assets/spellbee/spellbee12.jpg",

          "https://res.cloudinary.com/deql01hyd/image/upload/v1791089249/WhatsApp_Image_2026-06-22_at_8.50.34_AM.jpg",
          "https://res.cloudinary.com/deql01hyd/image/upload/v1791089249/1.jpg",
          "https://res.cloudinary.com/deql01hyd/image/upload/v1791089248/WhatsApp_Image_2026-06-22_at_8.51.09_AM.jpg",
        ],
      },
      {
        subtitle:
          "INDEPENDENCE DAY Competitions- Fancy dress competition for grades 1 and 2 Winners",
        assets: [
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997273/hofF_img6_isaz2w.jpg",
          "https://res.cloudinary.com/djwbvokes/image/upload/v1764997273/hofF_img7_ig8at4.jpg",
        ],
      },
    ],
  },
];

export default function OlympiadExcellence() {
  return (
    <section className="w-full bg-white px-5 py-16 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Page Title */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-[#0D1D85] md:text-4xl">
            Olympiad Excellence &amp; Other Achievements
          </h1>
          <p className="mt-3 text-gray-600">
            Celebrating our students&apos; achievements in Olympiads
            and inter-school competitions.
          </p>
        </div>

        {/* Academic Years */}
        {olympiadData.map((yearData) => (
          <div key={yearData.year} className="mb-16">
            <h2 className="mb-10 text-2xl font-bold uppercase tracking-wide text-[#ffc038] md:text-3xl">
              {yearData.year}
            </h2>

            {/* Achievement Categories */}
            {yearData.items.map((item) => (
              <div key={item.subtitle} className="mb-12">
                <h3 className="mb-6 border-l-4 border-[#ffc038] pl-4 text-lg font-semibold uppercase tracking-tight text-[#333389] md:text-xl">
                  {item.subtitle}
                </h3>

                {/* Responsive Image Grid */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                  {item.assets.map((src, index) => (
                    <div
                      key={`${src}-${index}`}
                      className="group relative w-full h-64 overflow-hidden rounded-xl bg-gray-100 shadow-md transitio-shadow duration-300 hover:shadow-xl"
                    >
                      <img
                        src={src}
                        alt={`${item.subtitle} - ${index + 1}`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
