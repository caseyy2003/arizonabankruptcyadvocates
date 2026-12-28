import Icon from "@/components/Icon";
import styles from "./GoogleReviews.module.css";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function GoogleReviews({ reviews }) {
  const { profileUrl, rating, count, asOf, excerpts } = reviews;
  return (
    <section
      id="reviews"
      className={"container " + styles.section}
      aria-labelledby="reviews-heading"
    >
      <div className={styles.header}>
        <div>
          <p className="eyebrow">Mesa office</p>
          <h2 id="reviews-heading">Mesa bankruptcy attorney reviews</h2>
        </div>
        <div className={styles.summary}>
          <div className={styles.rating}>
            <strong>{rating.toFixed(1)}</strong>
            <span
              className={styles.stars}
              role="img"
              aria-label="out of 5 stars"
            >
              <span style={{ width: `${rating * 20}%` }}>★★★★★</span>
            </span>
          </div>
          <div>
            <a href={profileUrl}>
              Read {count} Google reviews <Icon name="arrow" size={17} />
            </a>
            <p>
              As of{" "}
              <time dateTime={asOf}>{monthYear.format(new Date(asOf))}</time>
            </p>
          </div>
        </div>
      </div>
      <div className={styles.excerpts}>
        {excerpts.map(({ month, quote }) => (
          <figure key={quote}>
            <blockquote cite={profileUrl}>“{quote}”</blockquote>
            <figcaption>
              Google review excerpt ·{" "}
              <time dateTime={month}>{monthYear.format(new Date(month))}</time>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
