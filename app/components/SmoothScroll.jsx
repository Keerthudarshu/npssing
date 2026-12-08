"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    // Do not interfere with Sanity Studio or Admin Panel
    if (pathname?.startsWith("/studio") || pathname?.startsWith("/admin")) return;

    let lenis;
    let animationFrameId;
    let cancelled = false;

    // Loaded on demand so Lenis isn't part of the initial JS bundle every page pays for.
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        infinite: false,
      });

      function raf(time) {
        lenis.raf(time);
        animationFrameId = requestAnimationFrame(raf);
      }

      animationFrameId = requestAnimationFrame(raf);

      window.lenis = lenis;
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrameId);
      lenis?.destroy();
      window.lenis = null;
    };
  }, [pathname]);

  return <>{children}</>;
}
