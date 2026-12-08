import { SITE_URL } from "@/site.config";
import React from "react";
import CulturalandLiteraryFeats from "../../components/Achievements/CulturalandLiteraryFeats";
import FooterForHome from "../../components/main/home/FooterForHome";

export const metadata = {
  title: "Cultural and Literary Feats | NPS Singanayakanahalli",
  description:
    "Explore the Cultural and Literary Feats and inter-school achievements of students at NPS Singanayakanahalli.",
  alternates: {
    canonical: `${SITE_URL}/Achievements/cultural-and-literary-feats`,
  },
};

export default function Page() {
  return (
    <div>
      <main>
        <CulturalandLiteraryFeats />
      </main>

      <FooterForHome />
    </div>
  );
}
