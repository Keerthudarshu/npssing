import { notFound } from "next/navigation";
import { client } from "../../lib/sanity";
import EventDetailClient from "./EventDetailClient";

const getEventItem = async (slug) => {
  const query = `
    *[_type == "event" && slug.current == $slug][0] {
      title,
      date,
      description,
      "images": images[] {
        ...,
        _type == "videoFile" => {
          "videoUrl": video.asset->url
        }
      },
      "slug": slug.current
    }
  `;

  return client.fetch(query, { slug }, { next: { revalidate: 60 } });
};

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  if (!slug) return notFound();

  const event = await getEventItem(slug);
  if (!event) return notFound();

  return <EventDetailClient event={event} />;
}
