"use client";

import React, { useEffect, useRef } from "react";

export default function HomeVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Modern browsers (Chrome, Safari, Edge, Firefox) strictly enforce that
    // autoplay videos must be muted. React's JSX `muted` attribute does not
    // always set the underlying DOM properties, so we set them explicitly.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    let playPromise = null;

    const safePlay = () => {
      if (!video) return;
      video.muted = true;
      playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Play was prevented by browser policy or interrupted; will retry on interaction
        });
      }
    };

    const safePause = () => {
      if (!video) return;
      if (playPromise !== undefined && playPromise !== null) {
        playPromise
          .then(() => {
            video.pause();
          })
          .catch(() => {
            video.pause();
          });
      } else {
        video.pause();
      }
    };

    // IntersectionObserver to autoplay when visible and pause when scrolled out of view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            safePlay();
          } else {
            safePause();
          }
        });
      },
      {
        threshold: 0.15, // Smooth trigger across all screen sizes
      }
    );

    observer.observe(video);

    // Initial check if video is already visible in viewport on mount
    const rect = video.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      safePlay();
    }

    // Fallback: If browser autoplay policy blocked autoplay before user engagement,
    // resume playback on the first touch/scroll/click on the page.
    const handleFirstInteraction = () => {
      if (video && video.paused) {
        const currentRect = video.getBoundingClientRect();
        if (currentRect.top < window.innerHeight && currentRect.bottom > 0) {
          safePlay();
        }
      }
      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener("scroll", handleFirstInteraction);
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    window.addEventListener("scroll", handleFirstInteraction, { passive: true });
    window.addEventListener("click", handleFirstInteraction, { passive: true });
    window.addEventListener("touchstart", handleFirstInteraction, { passive: true });

    return () => {
      observer.disconnect();
      cleanupListeners();
    };
  }, []);

  return (
    <section className="w-full py-8 md:py-12 px-4 sm:px-6 md:px-8 bg-[#F8F9FE] flex justify-center items-center">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
        <div className="w-full aspect-video overflow-hidden rounded-2xl md:rounded-3xl shadow-xl border border-gray-200/70 bg-black">
          <video
            ref={videoRef}
            className="w-full h-full object-cover block"
            autoPlay
            controls
            muted
            loop
            preload="auto"
            poster="/assets/home/NPS_Thumbnail_bsqeag.png"
            playsInline
          >
            <source
              src="/assets/home/npss-video.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}

