"use client";
import React from "react";

export default function Overview() {
  return (
    <div className="bg-themeBg">
      {/* --- Header --- */}
      <div className="bg-themeOrangeColor relative py-6">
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
          Overview
        </h2>
      </div>

      {/* --- Content Section --- */}
      <div className="py-16 px-4 md:px-10 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Text Content */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm text-[#0D1D85] text-sm md:text-[15px] leading-relaxed text-justify flex flex-col gap-4 lg:col-span-8">
            <p>
              NPS started its journey in the year 1959 under the pioneering
              effort and careful nurturing by our Founder Chairman Dr. K P
              Gopalkrishna and Senior Principal Dr. Santhamma Gopalkrishna. With
              over five decades of experience in education Dr. K.P. Gopalkrishna
              is known for his forethought, high standards and focus on academic
              excellence. The National Public Schools have produced thousands of
              alumni that are placed at the best universities and organisations.
            </p>
            <p>
             National Public School - Singanayakanahalli is yet another
              addition to the NPS Group of Institutions; committed to the
              holistic development of its students. It is a co-educational
              school, affiliated to CBSE, Govt of India, New Delhi<b> (CBSE
              affiliation no: 831003).</b> Spread across a sprawling three acres of
              campus and away from the hustle and bustle of the city, National
              Public School - Singanayakanahalli gives a caring environment
              where the creativity of every student is fostered.
            </p>
            <p>
              Located in the quiet, salubrious environment with lots of greenery
              around, we are one of the best CBSE schools in Bangalore North.
              NPS-Singanayakanahalli has excellent road connectivity and
              state-of-art infrastructure. We are committed in providing
              progressive, inclusive and holistic education.
            </p>
            <p>
              NPS Singanayakanahalli aims to nurture children who are
              compassionate, respectful, caring and loving. We believe that
              learning is a lifelong companion that helps your child find
              fulfilment and satisfaction. The underlying context is always that
              there should be desire for excellence, zeal to go beyond the
              regular and provide for growth and development of individuals and
              societies in the coming future.
            </p>
            <p>
              We have well-trained teachers with excellent track record to
              nurture the talent and unique abilities of each student. We also
              encourage children to demonstrate their talent/interests in
              activities outside the classroom and activities that enhance the
              creativity & self-confidence.
            </p>
          </div>

          {/* Right Column: Image */}
          <div className="relative lg:col-span-4">
            <img
              // Replace this path with your actual image file path
              src="https://res.cloudinary.com/deql01hyd/image/upload/v1790676805/Overview_Image.jpg"
              alt="NPS Staff Group"
              className="w-full h-full md:h-[300px] object-cover rounded-[2rem] shadow-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
