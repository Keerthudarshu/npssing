"use client";

import React from "react";

import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa";

import {
  MdLocationOn,
  MdPhone,
  MdEmail,
} from "react-icons/md";

export default function FooterForHome() {
  return (
    <>
      {/* =========================================
          MAIN FOOTER
      ========================================== */}

      <footer className="bg-[#0D1D85] text-white pt-16 pb-8 px-6 md:px-16 border-t border-gray-800">

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-10">

          {/* =========================================
              COLUMN 1 - LOGO & SOCIAL MEDIA
          ========================================== */}

          <div className="flex flex-col gap-6 lg:w-1/3">

            {/* LOGO */}
            <div className="flex items-center gap-3">

              <img
                src="/assets/logo/logo.png"
                alt="National Public School Logo"
                className="w-16 h-16 object-contain bg-white rounded-full p-1"
              />

              <div className="uppercase leading-tight">

                <div className="text-lg font-medium tracking-wide">
                  National Public School
                </div>

                <div className="text-xl font-bold tracking-wider">
                  Singanayakanahalli
                </div>

              </div>

            </div>

            {/* AFFILIATION */}
            <div className="uppercase text-gray-200 text-sm">
              Affiliation no. 831003
            </div>

            

            {/* SOCIAL MEDIA */}
<div className="flex gap-2">
  <a
    href="https://www.instagram.com/npssing/"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-white/10 hover:bg-white/20 p-2 text-gray-100 rounded-lg transition-colors"
    aria-label="Instagram"
  >
    <FaInstagram size={24} />
  </a>

  <a
    href="https://www.youtube.com/@npssing"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-white/10 hover:bg-white/20 p-2 text-gray-100 rounded-lg transition-colors"
    aria-label="YouTube"
  >
    <FaYoutube size={24} />
  </a>

  <a
    href="https://www.facebook.com/NationalPublicSchoolSinganayakanahalli/"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-white/10 hover:bg-white/20 p-2 text-gray-100 rounded-lg transition-colors"
    aria-label="Facebook"
  >
    <FaFacebookF size={24} />
  </a>
</div>

{/* MANDATORY PUBLIC DISCLOSURE */}
<a
  href="/mandatory-public-disclosure"
  className="text-white font-semibold text-sm hover:text-yellow-400 transition-colors duration-300"
>
  Mandatory Public Disclosure
</a>
</div>

          {/* =========================================
    COLUMN 2 - CONTACT US
========================================= */}

<div className="flex flex-col gap-5 text-sm md:text-base font-light text-gray-200 lg:w-1/3">

  <h3 className="text-xl font-bold text-white mb-2">
    Contact Us
  </h3>

  {/* ADDRESS */}
<a
 href="https://www.google.com/maps/place/National+Public+School+Singanayakanahalli/@13.142658,77.565719,14z/data=!4m6!3m5!1s0x3bae18abb785e9e3:0x42ac12bd778fc2de!8m2!3d13.1426582!4d77.565719!16s%2Fg%2F11g6jfj3hh?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDkzMC4wIKXMDSoASAFQAw%3D%3D"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-start gap-3 leading-relaxed hover:text-yellow-400 transition-colors duration-300"
>
  <MdLocationOn
    className="mt-1 shrink-0 text-yellow-400"
    size={24}
  />

  <span>
    95/1, Singanayakanahalli, RTO Office Road,
    <br />
    Yelahanka, Bangalore-560064
  </span>
</a>

  {/* PHONE */}
  <a
    href="tel:+919663931330"
    className="flex items-center gap-3 hover:text-white transition-colors"
  >
    <MdPhone
      className="shrink-0 text-yellow-400"
      size={24}
    />

    <p>(+91) 9663931330</p>
  </a>

  {/* EMAIL */}
  <a
    href="mailto:info@npssing.com"
    className="flex items-center gap-3 hover:text-white transition-colors"
  >
    <MdEmail
      className="shrink-0 text-yellow-400"
      size={24}
    />

    <p>info@npssing.com</p>
  </a>


</div>


          {/* =========================================
              COLUMN 3 - FIND US
          ========================================== */}

          <div className="flex flex-col gap-4 w-full lg:w-1/3">

            <h3 className="text-xl font-bold text-white mb-2">
              Find Us
            </h3>

            <div className="w-full h-48 rounded-xl overflow-hidden shadow-lg border-2 border-white/10">

              <iframe
                title="NPS Singanayakanahalli Map"
                src="https://maps.google.com/maps?q=National%20Public%20School%20Singanayakanahalli,%2095/1,%20RTO%20Office%20Road,%20Yelahanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>

        </div>


        {/* =========================================
            BOTTOM BAR
        ========================================== */}

        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-400 gap-4">

          <div>
            Designed by{" "}
            <a
              href="https://wearestudios.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              WeAre Studios
            </a>
          </div>

          <div className="text-center md:text-right">
            © Copyright NPS Singanayakanahalli. All Rights Reserved
          </div>

        </div>

      </footer>
    </>
  );
}