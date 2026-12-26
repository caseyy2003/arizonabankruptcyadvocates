import Link from "next/link";
import { services } from "@/config/navigation";
import Icon from "@/components/Icon";
import styles from "./GuideCards.module.css";
export default function GuideCards({ summaries }) {
  return (
    <section className={styles.services} id="options">
      <div className="container">
        <h2>How we can help</h2>
        <div className={styles.cards}>
          {services.map(({ label, href, icon }) => (
            <Link key={href} href={href} className={styles.card}>
              <div className={styles.icons}>
                <Icon name={icon} size={39} />
                <Icon name="arrow" size={23} />
              </div>
              <h3>{label}</h3>
              <p>{summaries[href]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
