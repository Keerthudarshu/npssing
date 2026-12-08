import { SITE_URL } from "@/site.config";
export const metadata = {
  title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
  description:
    "NPS Singanayakanahalli offers spacious green campus, innovative teaching, and dedicated CBSE educators.",
  alternates: {
    canonical: `${SITE_URL}/parent_role`,
  },
  openGraph: {
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Explore NPS Singanayakanahalli – A peaceful 2-acre CBSE school campus promoting holistic student growth.",
    url: `${SITE_URL}/parent_role`,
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

import React from "react";
import Overview from "../components/SubPages/AboutUs/Overview/Overview";
import FooterForHome from "../components/main/home/FooterForHome";
import MissionVision from "../components/SubPages/AboutUs/MissionVision";
import ParentRole from "../components/SubPages/AboutUs/ParentRole";

export default function page() {
  return (
    <div>
      <ParentRole />
      <FooterForHome />
    </div>
  );
}
