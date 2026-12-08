import { SITE_URL } from "@/site.config";
import ClientPage from "../bangalore/ClientPage";

export const metadata = {
  title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
  description:
    "NPS North Bangalore offers an enriching learning experience built on academic excellence and character development.",
  alternates: {
    canonical: `${SITE_URL}/north-bangalore`,
  },
  openGraph: {
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Learn more about NPS North Bangalore – Academic excellence meets world-class learning environment.",
    url: `${SITE_URL}/north-bangalore`,
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
        width: 1200,
        height: 630,
        alt: "NPS North Bangalore Campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Learn more about NPS North Bangalore – Academic excellence meets world-class learning environment.",
    images: [
      "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
    ],
  },
};

export default function Home() {
  return <ClientPage title={"North Bangalore"} />;
}
