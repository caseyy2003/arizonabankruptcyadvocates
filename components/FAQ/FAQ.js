import styles from "./FAQ.module.css";
export default function FAQ({ items }) {
  if (!items?.length) return null;
  return (
    <section className={styles.section} id="faqs">
      <h2>Frequently asked questions</h2>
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
