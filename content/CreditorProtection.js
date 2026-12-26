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

      <h2 id="lawsuit">Collection lawsuits</h2>
      <p>
        Keep the summons, complaint, and any hearing notices together. Confirm
        the response deadline promptly. A bankruptcy filing may pause a pending
        collection case, but a pause alone does not resolve the debt or remove a
        judgment lien.
      </p>
      <p>
        Source:{" "}
        <a href="https://www.law.cornell.edu/uscode/text/11/362">
          11 U.S.C. § 362, automatic stay and exceptions
        </a>
        .
      </p>
    </ArticleLayout>
  );
}
