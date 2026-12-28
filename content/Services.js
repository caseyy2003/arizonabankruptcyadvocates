import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";
import CallToAction from "@/components/CallToAction/CallToAction";
import ConsultLink from "@/components/CallToAction/ConsultLink";
import FAQ from "@/components/FAQ/FAQ";
import Icon from "@/components/Icon";
import ChapterComparison from "@/content/ChapterComparison";
import { chapters, collections } from "@/content/serviceGuides";
import styles from "@/styles/Services.module.css";

export const questions = [
  {
    question: "Can bankruptcy help with medical debt?",
    answer:
      "Many unpaid medical bills can be cleared in bankruptcy. If you’re still receiving treatment, let us know which bills you already have and what care you expect next. A new bill for treatment after filing may fall outside your case.",
  },
  {
    question: "What if I owe back taxes?",
    answer:
      "Some older income taxes may qualify for discharge. The tax year alone won’t tell you. Gather your tax notices and the dates you filed each return so we can check when the tax was due, when it was assessed and whether the agency recorded a lien.",
  },
  {
    question: "Can I file if I’m self-employed?",
    answer:
      "Yes. If your income varies, bring a month-by-month breakdown of receipts and business expenses. We can look at what you earn after expenses, which tools you need for work and whether a payment plan would be affordable in slower months.",
  },
  {
    question: "Am I personally responsible for my small business debts?",
    answer:
      "Start with how you set up the business and what you signed. For example, a personal guarantee on a business lease could make you responsible even if the lease is in your LLC’s name. Bring the lease, loan agreements and any guarantees so we can separate your obligations from the company’s.",
  },
  {
    question: "What happens to shared debt after a divorce?",
    answer:
      "A creditor may still pursue you for a joint loan even if your divorce decree says your former spouse must pay it. Bring the decree and the original loan agreement. We’ll review what you owe the lender separately from what you owe your former spouse. Bankruptcy does not erase child support.",
  },
];

function ServiceLinks({ guides }) {
  return (
    <ul className={styles.links}>
      {guides.map(({ label, href, icon, guidance }) => (
        <li key={href}>
          <Link href={href}>
            <Icon name={icon} size={36} />
            <h3>{label}</h3>
            <Icon name="arrow" size={21} />
            <p>{guidance}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Services({ title }) {
  return (
    <>
      <div className="container">
        <Breadcrumbs title="Bankruptcy services" />
        <header className={styles.intro}>
          <div>
            <h1>{title}</h1>
            <p>
              Start with the problem you’re facing. You don’t have to choose a
              bankruptcy chapter before you talk with an attorney.
            </p>
          </div>
          <ConsultLink />
        </header>
        <section className={styles.group} id="creditor-actions">
          <h2>Help with creditor actions</h2>
          <p className={styles.deadline}>
            If you have a hearing, sale or garnishment coming up, tell us the
            date. Requesting a consultation doesn’t stop a deadline.
          </p>
          <ServiceLinks guides={collections} />
        </section>
      </div>
      <section className={styles.chapters} id="bankruptcy-options">
        <div className="container">
          <h2>Bankruptcy options</h2>
          <ServiceLinks guides={chapters} />
        </div>
        <details className={styles.comparison}>
          <summary className="container">
            Compare Chapter 7 and Chapter 13 <Icon name="down" size={18} />
          </summary>
          <ChapterComparison />
        </details>
      </section>
      <div className="container">
        <FAQ title="Other debts and life changes" items={questions} />
      </div>
      <CallToAction />
    </>
  );
}
