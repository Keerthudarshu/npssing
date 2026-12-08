import { SITE_URL } from "@/site.config";
import React from "react";
import BoardToppers from "../../components/Achievements/BoardToppers";
import FooterForHome from "../../components/main/home/FooterForHome";

export const metadata = {
  title: "Board Toppers | NPS Singanayakanahalli",
  description:
    "Explore the outstanding CBSE board toppers and academic achievements of National Public School (NPS) Singanayakanahalli students across Grades X and XII.",
  alternates: {
    canonical: `${SITE_URL}/Achievements/board-toppers`,
  },
  openGraph: {
    title: "Board Toppers | NPS Singanayakanahalli",
    description:
      "Explore the outstanding CBSE board toppers and academic achievements of National Public School (NPS) Singanayakanahalli students across Grades X and XII.",
    url: `${SITE_URL}/Achievements/board-toppers`,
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
    title: "Board Toppers | NPS Singanayakanahalli",
    description:
      "Explore the outstanding CBSE board toppers and academic achievements of National Public School (NPS) Singanayakanahalli students across Grades X and XII.",
    images: [
      "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
    ],
  },
};

export default function Page() {
  return (
    <div>
      <main>
        <BoardToppers />
      </main>
      <FooterForHome />
    </div>
  );
}