import Image from "next/image";
import Icon from "@/components/Icon";
import styles from "./AttorneyBio.module.css";

export default function AttorneyBio({ attorney, publications }) {
  return (
    <section
      id="about"
      aria-labelledby="attorney-name"
      className={"container " + styles.section}
    >
      <div className={styles.bio}>
        <Image
          className={styles.portrait}
          src={attorney.portrait}
          width={512}
          height={512}
          sizes="(max-width: 700px) 28vw, (max-width: 960px) 24vw, (max-width: 1280px) 28vw, 352px"
          alt={attorney.name}
        />
        <div className={styles.heading}>
          <p className="eyebrow">{attorney.role}</p>
          <h2 id="attorney-name">
            Meet <span>{attorney.name}</span>
          </h2>
        </div>
        <p className={styles.intro}>{attorney.introduction}</p>
        <div className={styles.copy}>
          <p>{attorney.approach}</p>
          <p className={styles.background}>{attorney.background}</p>
          <a className={styles.profile} href={attorney.profile}>
            {attorney.profileLabel} <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
      <h3 className={styles.mediaHeading}>{attorney.name} in the media</h3>
      <ul className={styles.media}>
        {publications.map(({ name, logo, href, width, height, stacked }) => (
          <li key={name}>
            <a
              href={href}
              aria-label={`Read the ${name} article featuring ${attorney.name}`}
            >
              <Image
                className={stacked ? styles.stacked : styles.logo}
                src={logo}
                alt={name}
                width={width}
                height={height}
                unoptimized
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
