import PageMeta from "@/lib/seo/PageMeta";
import Hero from "@/components/Hero/Hero";
import CallToAction from "@/components/CallToAction/CallToAction";
import FAQ from "@/components/FAQ/FAQ";

export default function HomeLayout({ page, children }) {
  return (
    <>
      <PageMeta page={page} />
      <Hero title={page.title} intro={page.intro} />
      {children}
      <div className="container">
        <FAQ items={page.faqs} />
      </div>
      <CallToAction />
    </>
  );
}
