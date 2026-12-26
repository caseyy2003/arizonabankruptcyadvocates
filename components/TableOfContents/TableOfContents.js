import { useState } from "react";
import Icon from "@/components/Icon";
import styles from "@/styles/Content.module.css";

export default function TableOfContents({ items }) {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="On this page" className={styles.contents}>
      <strong>On this page</strong>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-controls="section-links"
        aria-expanded={open}
      >
        On this page <Icon name="down" size={17} />
      </button>
      <ul id="section-links" data-open={open}>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={"#" + id}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
