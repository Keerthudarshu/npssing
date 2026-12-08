import React from "react";
import { SITE_URL } from "@/site.config";
import EventsRender from "@/app/components/SubPages/events/EventsRender";
import FooterForHome from "@/app/components/main/home/FooterForHome";

export async function generateMetadata({ params }) {
  // Await params for metadata
  const resolvedParams = await params;
  const year = resolvedParams.year;

  return {
    title: `Events AY ${year} - NPS Singanayakanahalli`,
    description: `Explore events and activities at NPS Singanayakanahalli for the academic year ${year}.`,
    alternates: {
      canonical: `${SITE_URL}/events/ay/${year}`,
    },
  };
}

export default async function AcademicYearEventsPage({ params }) {
  // CRITICAL: Await the params object
  const resolvedParams = await params;
  const year = resolvedParams.year;

  return (
    <div>
      {/* Now year will be "2025-26" instead of undefined */}
      <EventsRender year={year} />
      <FooterForHome />
    </div>
  );
}
