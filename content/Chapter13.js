import Link from "next/link";
import ArticleLayout from "@/layouts/ArticleLayout";

const intro =
  "Chapter 13 lets people with regular income propose a court-supervised repayment plan, usually lasting three to five years. It may give you time to catch up on missed mortgage payments while keeping your home.";

export default function Chapter13({ page }) {
  return (
    <ArticleLayout page={page} intro={intro}>
      <h2 id="mortgage">Can I catch up on my mortgage?</h2>
      <p>
        If a foreclosure sale is approaching, the sale date matters. Filing
        before the sale may pause the foreclosure and allow you to propose a
        plan to repay overdue installments. You generally need to keep making
        the new mortgage payments as they come due.
      </p>
      <p>
        Bring the sale notice and the latest mortgage statement. Ask the
        attorney to separate the amount needed to catch up from the cost of
        staying current.
      </p>

      <h2 id="payment">What determines the plan payment?</h2>
      <p>
        Two households with the same credit card debt can have different plan
        payments. Your income, allowed expenses, overdue secured payments,
        priority debts, and the value of property outside your exemptions can
        all affect the calculation.
      </p>
      <p>
        Ask which bills you would pay directly and which the trustee would pay
        through the plan. Your budget needs to cover both.
      </p>

      <h2 id="comparison">How does Chapter 7 compare?</h2>
      <p>
        <Link href="/chapter-7-bankruptcy">Chapter 7</Link> may eliminate
        qualifying debts more quickly, but it does not provide the same
        multi-year plan for catching up on missed payments. Compare the property
        you could keep, the monthly cost, and the time involved.
      </p>
      <p>
        Source:{" "}
        <a href="https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-13-bankruptcy-basics">
          U.S. Courts, Chapter 13 basics
        </a>
        .
      </p>
    </ArticleLayout>
  );
}
