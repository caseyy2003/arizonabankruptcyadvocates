import AttorneyBio from "@/components/AttorneyBio/AttorneyBio";
import { attorney, mediaPublications } from "@/content/Attorney";
import GuideCards from "@/components/RelatedArticles/GuideCards";
import styles from "@/styles/Home.module.css";

export const eyebrow = "Serving Mesa and the East Valley";
export const headline = "Mesa Bankruptcy Attorneys";
export const intro =
  "Find out which debts you can eliminate, what property you can keep, and whether Chapter 7 or Chapter 13 bankruptcy makes sense for you.";

export const faqs = [
  {
    question: "Can I meet with an attorney from home?",
    answer:
      "Yes. We offer free remote consultations anywhere in Arizona. When you schedule, let us know if you have a court date or a foreclosure sale coming up.",
  },
  {
    question: "Will I lose my car if I file?",
    answer:
      "That depends on your equity, the exemption available to you, and any loan or lease. Have the payoff amount, an estimate of the car’s value, and your payment status handy when you speak with an attorney.",
  },
  {
    question: "Does asking for a consultation stop collections?",
    answer:
      "No. A consultation alone does not stop a lawsuit, garnishment, or foreclosure. Filing a bankruptcy case generally pauses many collection actions, with exceptions. Keep track of deadlines while you explore your options.",
  },
];

const summaries = {
  "/chapter-7-bankruptcy":
    "See which debts you may be able to clear without a repayment plan and what property could be at risk.",
  "/chapter-13-bankruptcy":
    "Learn how a repayment plan could help you catch up on missed mortgage or car payments.",
  "/creditor-protection":
    "Find out when filing can pause a wage garnishment, collection lawsuit, or foreclosure.",
};

export default function Home() {
  return (
    <>
      <AttorneyBio attorney={attorney} publications={mediaPublications} />
      <GuideCards summaries={summaries} />
      <section className={"container " + styles.about}>
        <div>
          <p className="eyebrow">About our practice</p>
          <h2>What happens at your first consultation?</h2>
          <p>
            At Arizona Bankruptcy Advocates, we start with the problem that
            brought you here. A paycheck that came up short after a garnishment
            calls for a different conversation than a mortgage that’s three
            months behind.
          </p>
        </div>
        <ol>
          <li>
            <h3>Tell us what’s urgent</h3>Have any notices nearby so we can
            check the dates together.
          </li>
          <li>
            <h3>Walk through your finances</h3>Rough amounts for your income,
            debts, and property are a good starting point.
          </li>
          <li>
            <h3>Compare your options</h3>Ask what each approach would cost, how
            long it could take, and whether another option might work better.
          </li>
        </ol>
      </section>
    </>
  );
}
