import { SITE_URL } from "@/site.config";
import React from "react";
import FooterForHome from "../../components/main/home/FooterForHome";
import SportsClubs from "../../components/SubPages/Campus/SportsClubs";

export const metadata = {
  title: "Sports & Clubs | NPS Singanayakanahalli",
  description:
    "Explore the Sports and Clubs facilities at NPS Singanayakanahalli.",
  alternates: {
    canonical: `${SITE_URL}/campus/sports-clubs`,
  },
};

export default function Page() {
  return (
    <div>
      <SportsClubs />
      <FooterForHome />
    </div>
  );
}