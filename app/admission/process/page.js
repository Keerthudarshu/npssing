import { SITE_URL } from "@/site.config";

export const metadata = {
  title: "Admission Process | NPS Singanayakanahalli",
  description:
    "Learn about the admission process at NPS Singanayakanahalli.",
  alternates: {
    canonical: `${SITE_URL}/admission/process`,
  },
};

import FooterForHome from "@/app/components/main/home/FooterForHome";
import AdmissionProcess from "@/app/components/Admission/AdmissionProcess";

export default function Page() {
  return (
    <div>

      <main>
        <AdmissionProcess />
      </main>

      <FooterForHome />
    </div>
  );
}