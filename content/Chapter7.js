import Link from "next/link";
import ArticleLayout from "@/layouts/ArticleLayout";

const intro =
  "Chapter 7 can clear many credit card balances and medical bills without a repayment plan. Before filing, check whether you qualify and whether any of your property could be sold.";

const faqs = [
  {
    question: "Can I file if my income is above the median?",
    answer:
      "Possibly. For people with primarily consumer debts, being above the applicable median generally means the means test requires a closer look at allowable expenses. It does not automatically rule out Chapter 7.",
  },
  {
    question: "Will all of my debts go away?",
    answer:
      "No. Child support, many tax debts, and most student loans generally survive a Chapter 7 discharge. A lien can also remain on property even when your personal obligation to pay has ended.",
  },
];

export default function Chapter7({ page }) {
  return (
    <ArticleLayout page={page} intro={intro} faqs={faqs}>
      <h2 id="eligibility">How do I know if I qualify?</h2>
      <p>
        Start with the income your household received in the six full calendar
        months before the month you plan to file. For a July filing, that
        generally means January through June. Gather records for those months
        even if your pay has recently changed.
      </p>
      <p>
        An attorney can identify which income counts, check whether the means
        test applies, and review any previous bankruptcy filings.
      </p>

      <h2 id="property">What can I keep?</h2>
      <p>
        List what you own, its current value, and the balance on any loan
        secured by it. The difference between the value and the loan balance is
        your equity.
      </p>
      <p>
        For example, if a car is worth $18,000 and you owe $12,000, you have
        $6,000 in equity. The next question is whether an exemption protects
        that equity. Keeping the car also depends on how you handle the loan.
      </p>

      <h2 id="next-steps">What should I bring to a consultation?</h2>
      <ul>
        <li>Recent pay records and a rough budget for monthly expenses.</li>
        <li>Balances on credit cards, medical bills, and other loans.</li>
        <li>Any court papers, collection notices, or scheduled sale dates.</li>
      </ul>
      <p>
        If catching up on your mortgage is the priority, compare{" "}
        <Link href="/chapter-13-bankruptcy">Chapter 13 repayment plans</Link>.
      </p>
      <p>
        Source:{" "}
        <a href="https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-7-bankruptcy-basics">
          U.S. Courts, Chapter 7 basics
        </a>
        .
      </p>
    </ArticleLayout>
  );
}
