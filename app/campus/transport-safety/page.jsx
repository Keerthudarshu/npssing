import { SITE_URL } from "@/site.config";
import React from "react";
import FooterForHome from "../../components/main/home/FooterForHome";
import TransportSafety from "../../components/SubPages/Campus/TransportSafety";

export const metadata = {
  title: "Transport & Safety | NPS Singanayakanahalli",
  description:
    "Explore the Transport and Safety facilities at NPS Singanayakanahalli.",
  alternates: {
    canonical: `${SITE_URL}/campus/transport-safety`,
  },
};

export default function Page() {
  return (
    <div>
      <TransportSafety />
      <FooterForHome />
    </div>
  );
}