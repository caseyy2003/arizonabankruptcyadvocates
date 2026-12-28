import Services, { questions } from "@/content/Services";
import PageMeta from "@/lib/seo/PageMeta";

const page = {
  title: "Bankruptcy Services in Mesa, AZ",
  slug: "/services",
  description:
    "Get help with wage garnishment, foreclosure, credit card lawsuits and repossession in Mesa. Compare Chapter 7 and Chapter 13 or request a free consultation.",
  faqs: questions,
};

export default function ServicesPage() {
  return (
    <>
      <PageMeta page={page} />
      <Services title={page.title} />
    </>
  );
}
