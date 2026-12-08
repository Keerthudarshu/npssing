import { SITE_URL } from "@/site.config";
import React from "react";
import FooterForHome from "../../components/main/home/FooterForHome";
import AVRoom from "../../components/SubPages/Campus/AVRoom";

export const metadata = {
  title: "Audio Visual Rooms | NPS Singanayakanahalli",
  description:
    "Explore the Audio Visual Rooms at NPS Singanayakanahalli.",
  alternates: {
    canonical: `${SITE_URL}/campus/audio-visual`,
  },
};

export default function Page() {
  return (
    <div>
      <AVRoom />
      <FooterForHome />
    </div>
  );
}