import { SITE_URL } from "@/site.config";
import React from "react";

import FooterForHome from "../../components/main/home/FooterForHome";
import MediaCenter from "../../components/SubPages/Campus/MediaCenter";

export const metadata = {
  title: "Library | NPS Singanayakanahalli",
  description:
    "Explore the Library facilities at NPS Singanayakanahalli.",
  alternates: {
    canonical: `${SITE_URL}/campus/library`,
  },
};

export default function Page() {
  return (
    <div>
      <MediaCenter />
      <FooterForHome />
    </div>
  );
}