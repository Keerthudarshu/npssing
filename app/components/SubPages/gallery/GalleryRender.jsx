import React from "react";
import Link from "next/link";
import PageMainTitle from "../../common/PageMainTitle";
import GalleryCard from "./GalleryCard";
import { client } from "./../../../lib/sanity";
import { attachAnnualDayPhotos } from "@/app/helpers/annualDayData";
import { attachYogaDayPhotos } from "@/app/helpers/yogaDayData";
import { attachKannadaRajyotsavaData } from "@/app/helpers/kannadaRajyotsavaData";

const getGalleryData = async (academicYear) => {
  const startYear = academicYear.split("-")[0];
  const endYear = `20${academicYear.split("-")[1]}`;

  const startDate = `${startYear}-06-01`;
  const endDate = `${endYear}-05-31`;

  const query = `
    *[_type == "gallery" && date >= $startDate && date <= $endDate] | order(date desc) {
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

  const params = { startDate, endDate };
  const data = await client.fetch(query, params, { next: { revalidate: 60 } });
  return data;
};

export default async function GalleryRender({ academicYear }) {
  const yearToFetch = academicYear || "2025-26";
  const galleryRaw = await getGalleryData(yearToFetch);
  const gallery = Array.isArray(galleryRaw)
    ? galleryRaw.map((e) =>
        attachKannadaRajyotsavaData(
          attachYogaDayPhotos(attachAnnualDayPhotos(e)),
          { forAlbum: false }
        )
      )
    : [];

  // List of all academic years for navigation
  const allYears = ["2025-26", "2024-25", "2023-24"];
  // Filter out the current year to show only "previous" or "other" options
  const otherYears = allYears.filter((y) => y !== yearToFetch);

  return (
    <div className="bg-[#F4F6FF] min-h-screen pb-20">
      <PageMainTitle key={"gallery1"} title={`Gallery ${yearToFetch}`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-col gap-10">
        {gallery && gallery.length > 0 ? (
          gallery.map((item) => <GalleryCard key={item._id} event={item} />)
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-100">
            <p className="text-[#0D1D85] font-bold text-2xl">
              No Memories Found
            </p>
            <p className="text-gray-500 mt-2 max-w-md mx-auto">
              We couldn't find any gallery items for the academic year{" "}
              {yearToFetch}.
            </p>
          </div>
        )}

        {/* --- Previous Years Section --- */}
        <div className="mt-16 border-t border-gray-200 pt-10">
          <h4 className="text-[#0D1D85] font-bold text-center mb-6 tracking-wide">
            EXPLORE OTHER ACADEMIC YEARS
          </h4>
          <div className="flex flex-wrap justify-center gap-4">
            {otherYears.map((year) => (
              <Link
                key={year}
                href={`/gallery/ay/${year}`}
                className="px-6 py-3 bg-white border-2 border-[#0D1D85] !text-[#0D1D85] rounded-full font-bold hover:!bg-[#0D1D85] hover:!text-white transition-all duration-300 shadow-sm"
              >
                AY {year}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
