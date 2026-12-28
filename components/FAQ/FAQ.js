import styles from "./FAQ.module.css";
export default function FAQ({ items, title = "Frequently asked questions" }) {
  if (!items?.length) return null;
  return (
    <section className={styles.section} id="faqs">
      <h2>{title}</h2>
      <div>
        {items.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
