import { SITE_URL } from "@/site.config";
export const metadata = {
  title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
  description:
    "NPS Singanayakanahalli offers spacious green campus, innovative teaching, and dedicated CBSE educators.",
  alternates: {
    canonical: `${SITE_URL}/main/home`,
  },
  openGraph: {
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Explore NPS Singanayakanahalli – A peaceful 2-acre CBSE school campus promoting holistic student growth.",
    url: `${SITE_URL}/main/home`,
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
        width: 1200,
        height: 630,
        alt: "NPS Singanayakanahalli Campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Explore NPS Singanayakanahalli – A peaceful 2-acre CBSE school campus promoting holistic student growth.",
    images: [
      "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
    ],
  },
};

import IntroHome from "@/app/components/main/home/IntroHome";
import RenderHome from "@/app/components/main/home/RenderHome";
import React from "react";

export default function Page() {
  return (
    <div>
      <RenderHome />
    </div>
  );
}
