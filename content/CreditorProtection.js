import Link from "next/link";
import ArticleLayout from "@/layouts/ArticleLayout";

const intro =
  "Filing a bankruptcy case generally pauses many collection actions through a court protection called the automatic stay. A consultation alone won’t stop a deadline. If a sale, hearing, or paycheck deduction is coming up, mention the date when you call.";

export default function CreditorProtection({ page }) {
  return (
    <ArticleLayout page={page} intro={intro}>
      <h2 id="garnishment">Wage garnishment</h2>
      <p>
        Bring the garnishment order and your latest pay stub. The type of debt
        matters. The stay usually stops ongoing garnishment for a credit card
        judgment, but withholding for child support can continue.
      </p>

      <h2 id="foreclosure">Foreclosure</h2>
      <p>
        Check the exact sale date and time on the trustee’s sale notice. A
        filing before a sale may pause it. A lender can ask the court to lift
        the stay, and an earlier bankruptcy dismissal may limit the protection
        available.
      </p>
      <p>
        If you want to keep the home, ask whether a{" "}
        <Link href="/chapter-13-bankruptcy">Chapter 13 plan</Link> could cover
        the missed payments while you make the current ones.
      </p>

      <h2 id="lawsuit">Credit card and other collection lawsuits</h2>
      <p>
        If a credit card company or debt buyer sues you, check the summons for
        the court name, case number and instructions for responding. Write down
        when you received the papers and confirm your deadline promptly. Keep
        the complaint and any hearing notices with the summons.
      </p>
      <p>
        Filing bankruptcy may pause a pending collection case. Scheduling a
        consultation does not extend your response deadline. If the creditor
        already has a judgment, bring a copy. A pause in collections alone does
        not remove a judgment lien.
      </p>

      <h2 id="repossession">Vehicle repossession</h2>
      <p>
        <strong>If you still have the car,</strong> filing bankruptcy may pause
        repossession. To work out whether you can keep it, gather your loan
        balance, monthly payment and the amount you’re behind. Compare the cost
        of catching up with what you can afford each month.
      </p>
      <p>
        <strong>If the lender has taken the car,</strong> ask right away whether
        it has been sold and when any sale is scheduled. Filing bankruptcy does
        not automatically get the car back. Save any sale notice and speak with
        an attorney promptly about your options before the sale.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a href="https://www.law.cornell.edu/uscode/text/11/362">
            11 U.S.C. § 362, automatic stay and exceptions
          </a>
        </li>
        <li>
          <a href="https://www.azleg.gov/ars/47/09623.htm">
            A.R.S. § 47-9623, right to redeem collateral
          </a>
        </li>
        <li>
          <a href="https://www.supremecourt.gov/opinions/20pdf/19-357_6k47.pdf">
            U.S. Supreme Court, City of Chicago v. Fulton (PDF)
          </a>
        </li>
      </ul>
    </ArticleLayout>
  );
}
