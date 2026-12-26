import PageMeta from "@/lib/seo/PageMeta";
import Consultation from "@/content/Consultation";

const page = {
  slug: "/consultation-request",
  title: "Request a Free Consultation",
  description:
    "Schedule a free remote consultation with Arizona Bankruptcy Advocates. Find out what to have ready when you call.",
};

export default function ConsultationPage() {
  return (
    <>
      <PageMeta page={page} />
      <Consultation title={page.title} />
    </>
  );
}
