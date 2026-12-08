import { notFound } from "next/navigation";
import { client } from "../../lib/sanity";
import GalleryDetailClient from "./GalleryDetailClient";
import { attachAnnualDayPhotos } from "@/app/helpers/annualDayData";
import { attachYogaDayPhotos } from "@/app/helpers/yogaDayData";
import { attachKannadaRajyotsavaData } from "@/app/helpers/kannadaRajyotsavaData";

const getGalleryItem = async (slug) => {
  const query = `
    *[_type == "gallery" && slug.current == $slug][0] {
      _id,
      title,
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

  return client.fetch(query, { slug }, { next: { revalidate: 60 } });
};

export default async function GalleryDetailPage({ params }) {
  const { slug } = await params;
  if (!slug) return notFound();

  let event = await getGalleryItem(slug);
  if (!event && slug === "kannada-rajyotsava") {
    event = {
      _id: "kannada-rajyotsava",
      title: "Karnataka Rajyotsava Celebration 2026",
      slug: "kannada-rajyotsava",
      date: "02/11/2026",
      description: "",
      images: [],
    };
  }
  if (!event) return notFound();

  event = attachAnnualDayPhotos(event, { forAlbum: true });
  event = attachYogaDayPhotos(event);
  event = attachKannadaRajyotsavaData(event, { forAlbum: true });

  return <GalleryDetailClient event={event} />;
}
