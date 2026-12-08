import { SITE_URL } from "@/site.config";

export const metadata = {
  title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
  description:
    "NPS Bangalore campus delivers high-quality CBSE education with modern facilities and experienced faculty.",
  alternates: {
    canonical: `${SITE_URL}/thankyou`,
  },
  openGraph: {
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Learn more about NPS Bangalore campus with state-of-the-art facilities, CBSE curriculum and holistic learning.",
    url: `${SITE_URL}/thankyou`,
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
        width: 1200,
        height: 630,
        alt: "NPS Bangalore Campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
    description:
      "Learn more about NPS Bangalore campus with modern CBSE education and holistic development.",
    images: [
      "https://res.cloudinary.com/djwbvokes/image/upload/v1764219262/NPSLogo_g1cyhz.png",
    ],
  },
};

import ThankYouContent from "../components/ThankYou/ThankYouContent";

export default function Page() {
  return <ThankYouContent />;
}
