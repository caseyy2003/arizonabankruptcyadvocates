import Head from "next/head";
import { site, phoneHref } from "@/config/site";

export default function PageMeta({ page, article = false }) {
  const url = new URL(page.slug, site.url).href;
  const title = page.title + " | " + site.name;
  const image = site.url + site.image;
  const publisher = { "@id": site.url + "/#organization" };
  const website = { "@id": site.url + "/#website" };
  const faq = page.faqs?.length > 0;
  const graph = [
    {
      ...publisher,
      "@type": "Organization",
      name: site.name,
      legalName: site.legalName || undefined,
      url: site.url,
      telephone: phoneHref.slice(4),
    },
    {
      ...website,
      "@type": "WebSite",
      url: site.url,
      name: site.name,
      publisher,
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      name: title,
      url,
      description: page.description,
      isPartOf: website,
      publisher,
      hasPart: faq ? { "@id": url + "#faqs" } : undefined,
      lastReviewed: page.reviewer ? page.reviewed : undefined,
      reviewedBy: page.reviewer
        ? { "@type": "Person", name: page.reviewer }
        : undefined,
    },
  ];
  if (faq)
    graph.push({
      "@type": "FAQPage",
      "@id": url + "#faqs",
      mainEntity: page.faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  if (article)
    graph.push(
      {
        "@type": "BreadcrumbList",
        itemListElement: [site.name, page.title].map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: i ? url : site.url + "/",
        })),
      },
      {
        "@type": "Article",
        "@id": url + "#article",
        headline: page.title,
        description: page.description,
        mainEntityOfPage: { "@id": url + "#webpage" },
        publisher,
        datePublished: page.published,
        dateModified: page.updated,
      },
    );
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:type" content={article ? "article" : "website"} />
        {process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" && (
          <meta name="robots" content="noindex" />
        )}
      </Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
