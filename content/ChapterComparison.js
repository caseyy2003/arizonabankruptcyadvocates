import Link from "next/link";
import styles from "@/styles/ChapterComparison.module.css";

const rows = [
  {
    topic: "Eligibility",
    chapter7:
      "An income-based means test usually applies if most of your debts are personal.",
    chapter13:
      "You need regular income and an affordable plan. Debt limits apply.",
  },
  {
    topic: "Time to discharge",
    chapter7: "Typically about 4 months after filing.",
    chapter13: "Usually after completing a 3- to 5-year plan.",
  },
  {
    topic: "Monthly payments",
    chapter7: "No repayment plan. You may still have mortgage or car payments.",
    chapter13:
      "Your first plan payment is usually due within 30 days of filing.",
  },
  {
    topic: "Credit cards and medical bills",
    chapter7: "A discharge can clear most of these balances.",
    chapter13:
      "You may pay part of the balance and discharge the rest if it qualifies.",
  },
  {
    topic: "Keeping property",
    chapter7:
      "A trustee may sell property with equity your exemptions don’t cover.",
    chapter13:
      "You can usually keep your property. Unprotected equity may raise your payments.",
  },
  {
    topic: "Missed mortgage payments",
    chapter7:
      "Filing may pause a foreclosure, but Chapter 7 offers no plan to catch up.",
    chapter13: "You may catch up over time while making your regular payments.",
  },
  {
    topic: "Car loans",
    chapter7:
      "Your lender can still repossess the car if you fall behind after bankruptcy.",
    chapter13:
      "Paying the loan through your plan may lower your monthly payment.",
  },
];

const courtGuides =
  "https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics";

export default function ChapterComparison() {
  return (
    <section
      id="chapter-comparison"
      className={"container " + styles.section}
      aria-labelledby="comparison-heading"
    >
      <h2 id="comparison-heading">
        Chapter&nbsp;7 vs. Chapter&nbsp;13 bankruptcy
      </h2>
      <p className={styles.intro}>
        If credit card bills are your biggest concern,{" "}
        <Link href="/chapter-7-bankruptcy">Chapter 7</Link> may clear those
        debts without a payment plan. If you’re behind on your mortgage,{" "}
        <Link href="/chapter-13-bankruptcy">Chapter 13</Link> may give you time
        to catch up and keep your home.
      </p>

      <table className={styles.table} aria-labelledby="comparison-heading">
        <thead>
          <tr>
            <th scope="col">Key differences</th>
            <th scope="col">Chapter 7</th>
            <th scope="col">Chapter 13</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ topic, chapter7, chapter13 }) => (
            <tr key={topic}>
              <th scope="row">{topic}</th>
              <td>{chapter7}</td>
              <td>{chapter13}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className={styles.note}>
        <strong>What does discharge mean?</strong> A discharge ends your legal
        obligation to pay certain debts. In either chapter, you still owe child
        support. A discharge alone doesn’t remove a lien on your home or car.
      </p>
      <p className={styles.sources}>
        U.S. Courts guides to{" "}
        <a href={courtGuides + "/chapter-7-bankruptcy-basics"}>Chapter 7</a>,{" "}
        <a href={courtGuides + "/chapter-13-bankruptcy-basics"}>Chapter 13</a>{" "}
        and{" "}
        <a href={courtGuides + "/discharge-bankruptcy-bankruptcy-basics"}>
          discharge
        </a>
        .
      </p>
    </section>
  );
}
