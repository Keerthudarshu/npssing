import FooterForHome from "@/app/components/main/home/FooterForHome";
import GalleryRender from "@/app/components/SubPages/gallery/GalleryRender";
import { SITE_URL } from "@/site.config";

export async function generateMetadata({ params }) {
  // Await params to access the year safely
  const { year } = await params;
  const title = `Gallery AY ${year} | NPS Singanayakanahalli`;

  return {
    title: title,
    description: `Explore the vibrant campus life and events at NPS Singanayakanahalli for the academic year ${year}.`,
    alternates: {
      canonical: `${SITE_URL}/gallery/ay/${year}`,
    },
    openGraph: {
      title: title,
      description: `Glimpses of activities and milestones at NPS Singanayakanahalli during AY ${year}.`,
      url: `${SITE_URL}/gallery/ay/${year}`,
      type: "website",
      images: [
        {
          url: "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
          width: 1200,
          height: 630,
          alt: `NPS Singanayakanahalli Gallery ${year}`,
        },
      ],
    },
  };
}

// Make the Page function async to await params
export default async function Page({ params }) {
  const { year } = await params;

  return (
    <div>
      {/* Pass the unwrapped year to the component */}
      <GalleryRender academicYear={year} />
      <FooterForHome />
    </div>
  );
}
