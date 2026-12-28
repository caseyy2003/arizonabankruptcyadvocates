import Link from "next/link";
import Icon from "@/components/Icon";
import styles from "./GuideCards.module.css";

export default function GuideCards({ guides }) {
  return (
    <section className={styles.services} id="options">
      <div className="container">
        <h2>How we can help</h2>
        <div className={styles.cards}>
          {guides.map(({ label, href, icon, summary }) => (
            <Link key={href} href={href} className={styles.card}>
              <div className={styles.icons}>
                <Icon name={icon} size={39} />
                <Icon name="arrow" size={23} />
              </div>
              <h3>{label}</h3>
              <p>{summary}</p>
            </Link>
          ))}
        </div>
        <div className={styles.allServices}>
          <Link href="/services" className="button">
            View All Bankruptcy Services <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
