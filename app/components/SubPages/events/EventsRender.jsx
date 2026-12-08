import React from "react";
import PageMainTitle from "../../common/PageMainTitle";
import EventCard from "./EventCard";
import { client } from "./../../../lib/sanity";

const getEventsData = async () => {
  // Added a check to handle null dates and ensure strict descending order
  const query = `
    *[_type == "event"] | order(date desc) {
      _id,
      title,
      "slug": slug.current,
      date,
      description,
      "images": images[] {
        ...,
        _type == "videoFile" => {
          "videoUrl": video.asset->url
        }
      }
    }
  `;
  const data = await client.fetch(query, {}, { next: { revalidate: 60 } });
  return data;
};

export default async function EventsRender() {
  const eventsRaw = await getEventsData();

  // 1. ROBUST SORTING
  const sortedEvents =
    eventsRaw?.sort((a, b) => {
      // If date is missing, push to bottom
      if (!a.date) return 1;
      if (!b.date) return -1;

      // Convert to timestamps for accurate numerical comparison
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }) || [];

  return (
    <div className="bg-[#F4F6FF] min-h-screen pb-20">
      <PageMainTitle key={"events1"} title={"Events"} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-col gap-10">
        {sortedEvents.length > 0 ? (
          sortedEvents.map((event) => {
            // 2. FORMATTING FOR DISPLAY (DD/MM/YYYY)
            const dateObj = new Date(event.date);
            const day = String(dateObj.getDate()).padStart(2, "0");
            const month = String(dateObj.getMonth() + 1).padStart(2, "0");
            const year = dateObj.getFullYear();
            const displayDate = `${day}/${month}/${year}`;

            const formattedEvent = {
              id: event._id,
              title: event.title,
              date: displayDate, // Now passed as DD/MM/YYYY
              slug: event.slug,
              description: event.description,
              images: event.images || [],
            };

            return <EventCard key={formattedEvent.id} event={formattedEvent} />;
          })
        ) : (
          <p className="text-center text-gray-500">No events found.</p>
        )}
      </div>
    </div>
  );
}
