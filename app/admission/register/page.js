import { SITE_URL } from "@/site.config";
export const metadata = {
  title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
  description:
    "NPS Singanayakanahalli offers spacious green campus, innovative teaching, and dedicated CBSE educators.",
  alternates: {
    canonical: `${SITE_URL}/admission/register`,
  },
  openGraph: {
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Explore NPS Singanayakanahalli – A peaceful 2-acre CBSE school campus promoting holistic student growth.",
    url: `${SITE_URL}/admission/register`,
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

import FooterForHome from "@/app/components/main/home/FooterForHome";
import RegisterRender from "@/app/components/SubPages/Register/RegisterRender";
import React from "react";

export default function Page() {
  return (
    <div>
      <RegisterRender />
      <FooterForHome />
    </div>
  );
}
