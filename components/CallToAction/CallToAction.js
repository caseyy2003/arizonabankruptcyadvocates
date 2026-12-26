import ConsultLink from "./ConsultLink";
import styles from "./CallToAction.module.css";

export default function CallToAction() {
  return (
    <section className={styles.section}>
      <div className={"container " + styles.row}>
        <div>
          <h2>Talk through your options</h2>
          <p>Meet with an attorney remotely from anywhere in Arizona.</p>
        </div>
        <ConsultLink />
      </div>
    </section>
  );
}
