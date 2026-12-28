import Image from "next/image";
import { site } from "@/config/site";
import ConsultLink from "@/components/CallToAction/ConsultLink";
import styles from "./Hero.module.css";

export default function Hero({ eyebrow, title, intro }) {
  return (
    <section className={styles.hero}>
      <Image
        src={site.image}
        alt=""
        fill
        preload
        sizes="100vw"
        className={styles.photo}
      />
      <div className={"container " + styles.content}>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className={styles.intro}>{intro}</p>
        <ConsultLink />
      </div>
    </section>
  );
}
