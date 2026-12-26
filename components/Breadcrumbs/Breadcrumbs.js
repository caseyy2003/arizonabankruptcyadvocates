import Link from "next/link";
import styles from "@/styles/Content.module.css";

export default function Breadcrumbs({ title }) {
  return (
    <nav className={styles.crumbs} aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}
