import { Children, isValidElement } from "react";
import PageMeta from "@/lib/seo/PageMeta";
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";
import FAQ from "@/components/FAQ/FAQ";
import CallToAction from "@/components/CallToAction/CallToAction";
import ConsultLink from "@/components/CallToAction/ConsultLink";
import TableOfContents from "@/components/TableOfContents/TableOfContents";
import styles from "@/styles/Content.module.css";

function dateLabel(date) {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
    day: "numeric",
  });
}

// Pass the article's top-level JSX here so its headings also drive navigation.
export default function ArticleLayout({ page, intro, tool, faqs, children }) {
  const sections = Children.toArray(children)
    .filter(
      (child) => isValidElement(child) && child.type === "h2" && child.props.id,
    )
    .map(({ props }) => ({ id: props.id, label: props.children }));
  if (faqs?.length)
    sections.push({ id: "faqs", label: "Frequently asked questions" });

  return (
    <>
      <PageMeta page={{ ...page, faqs }} article />
      <article className={"container " + styles.article}>
        <Breadcrumbs title={page.title} />
        <header className={styles.intro}>
          <h1>{page.title}</h1>
          <p>{intro}</p>
          {(page.reviewer || page.updated) && (
            <div className={styles.trust}>
              {page.reviewer && (
                <span>
                  Reviewed by {page.reviewer}
                  {page.reviewed && (
                    <>
                      {" "}
                      on{" "}
                      <time dateTime={page.reviewed}>
                        {dateLabel(page.reviewed)}
                      </time>
                    </>
                  )}
                </span>
              )}
              {page.updated && (
                <span>
                  Last updated{" "}
                  <time dateTime={page.updated}>{dateLabel(page.updated)}</time>
                </span>
              )}
            </div>
          )}
        </header>
        {tool && <div className={styles.tool}>{tool}</div>}
        <div className={styles.columns}>
          <aside className={styles.sidebar}>
            {sections.length > 0 && <TableOfContents items={sections} />}
            <ConsultLink />
          </aside>
          <div className={styles.content}>{children}</div>
        </div>
        <FAQ items={faqs} />
      </article>
      <CallToAction />
    </>
  );
}
