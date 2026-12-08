import { SITE_URL } from "@/site.config";
import React from "react";
import FooterForHome from "../../components/main/home/FooterForHome";
import ArtsPerformance from "./ArtsPerformance";

export const metadata = {
  title: "Arts & Performance | NPS Singanayakanahalli",
  description:
    "Explore the Arts & Performance facilities at NPS Singanayakanahalli.",
  alternates: {
    canonical: `${SITE_URL}/campus/arts-performance`,
  },
};

export default function Page() {
  return (
    <div>
      <ArtsPerformance />
      <FooterForHome />
    </div>
  );
}