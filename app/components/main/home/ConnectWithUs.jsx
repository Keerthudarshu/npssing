import React, { useState } from "react";
import { FaInstagram, FaYoutube, FaFacebookF, FaPlay } from "react-icons/fa";

export default function ConnectWithUs() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const socialLinks = [
    {
      id: 1,
      icon: <FaInstagram size={40} />,
      url: "https://www.instagram.com/npssing/", // Add your actual link
      bgImage: "/assets/home/SASP9927_btctnf.jpg", // Replace with your image
      color: "hover:bg-pink-600",
    },
    {
      id: 2,
      icon: <FaYoutube size={40} />,
      url: "https://www.youtube.com/@npssing", // Add your actual link
      bgImage: "/assets/home/SASP9928_dx5was.jpg",
      color: "hover:bg-red-600",
    },
    {
      id: 3,
      icon: <FaFacebookF size={35} />,
      url: "https://www.facebook.com/NationalPublicSchoolSinganayakanahalli/", // Add your actual link
      bgImage: "/assets/home/SASP991_u1hurt.jpg",
      color: "hover:bg-blue-600",
    },
  ];

  return (
    <div className="bg-[#F8F9FE] py-16 px-6 md:px-16 overflow-hidden relative">
      
      {/* Optional: Add doodle background div here if you have the asset */}
      
      <div className="max-w-7xl mx-auto">
        {/* --- Header --- */}
        <h2 className="text-[#0D1D85] text-3xl md:text-5xl font-bold text-center mb-12">
          Connect With Us
        </h2>

        {/* --- Grid Layout --- */}
        {/* We use a 5-column grid on large screens. Social cards take 1 col, Video takes 2 cols. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 h-auto lg:h-[350px]">
          
          {/* --- Social Cards (First 3) --- */}
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group col-span-1 rounded-3xl overflow-hidden cursor-pointer h-[300px] lg:h-full shadow-lg"
            >
              {/* Background Image with Zoom Effect */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={social.bgImage}
                  alt="Social Background"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
              </div>

              {/* Icon */}
              <div className="absolute inset-0 flex items-center justify-center text-white drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                {social.icon}
              </div>
            </a>
          ))}

          {/* --- Video Card (Last One) --- */}
          {/* Spans 2 columns on large screens to look wider */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2 rounded-3xl overflow-hidden h-[300px] lg:h-full shadow-lg relative bg-black">
            {!isVideoPlaying ? (
              /* Video Thumbnail State */
              <div 
                className="w-full h-full relative cursor-pointer group"
                onClick={() => setIsVideoPlaying(true)}
              >
                <img
                  src="/assets/home/NPS_Thumbnail_bsqeag.png" // Replace with your video thumbnail
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center pl-1 shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <FaPlay className="text-[#0D1D85] ml-1" size={24} />
                  </div>
                </div>
              </div>
            ) : (
              /* Active Video State (YouTube Embed) */
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/Y59VJu3FcIs?autoplay=1" // Replace ID with your video ID
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}