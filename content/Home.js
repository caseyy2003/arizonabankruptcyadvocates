import GoogleReviews from "@/components/GoogleReviews/GoogleReviews";
import { mesaReviews } from "@/content/MesaReviews";
import GuideCards from "@/components/RelatedArticles/GuideCards";
import ChapterComparison from "@/content/ChapterComparison";
import styles from "@/styles/Home.module.css";

export const eyebrow = "Serving Mesa and the East Valley";
export const headline = "Mesa Bankruptcy Attorneys";
export const intro =
  "Ask a Mesa bankruptcy attorney which debts you can eliminate, what property you can keep, and whether Chapter 7 or Chapter 13 makes sense for you.";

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

const guides = [
  {
    label: "Chapter 7 Bankruptcy",
    href: "/chapter-7-bankruptcy",
    icon: "document",
    summary:
      "Find out if you qualify, which debts you could clear and what property you could keep.",
  },
  {
    label: "Chapter 13 Bankruptcy",
    href: "/chapter-13-bankruptcy",
    icon: "calendar",
    summary:
      "See what goes into a monthly repayment plan and how it could help you catch up on missed payments.",
  },
  {
    label: "Wage Garnishment",
    href: "/creditor-protection#garnishment",
    icon: "paycheck",
    summary:
      "Learn which paycheck deductions bankruptcy can stop and which may continue after you file.",
  },
  {
    label: "Foreclosure",
    href: "/creditor-protection#foreclosure",
    icon: "house",
    summary:
      "Learn why the trustee’s sale date matters and how Chapter 13 may help you keep your home.",
  },
  {
    label: "Credit Card Lawsuits",
    href: "/creditor-protection#lawsuit",
    icon: "courthouse",
    summary:
      "Know what to check on your summons and how filing bankruptcy may affect a pending lawsuit.",
  },
  {
    label: "Vehicle Repossession",
    href: "/creditor-protection#repossession",
    icon: "car",
    summary:
      "Explore your options if you’ve missed car payments or your lender has already taken the vehicle.",
  },
];

export default function Home() {
  return (
    <>
      <GoogleReviews reviews={mesaReviews} />
      <GuideCards guides={guides} />
      <ChapterComparison />
      <section id="about" className={"container " + styles.about}>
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
