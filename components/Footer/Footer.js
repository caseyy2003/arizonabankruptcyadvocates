import Link from "next/link";
import { phoneHref, site } from "@/config/site";
import { services } from "@/config/navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <div>
            <Link href="/" className={styles.name}>
              {site.name}
            </Link>
            {site.legalName && <p>A trade name of {site.legalName}</p>}
            <a href={phoneHref}>{site.phone}</a>
          </div>
          <nav aria-label="Footer">
            {services.map(({ label, href }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <Link href={site.consultation}>Free consultation</Link>
          </nav>
        </div>
        <p>
          <strong>
            We are a debt relief agency. We help people file for bankruptcy
            relief under the Bankruptcy Code.
          </strong>
        </p>
        <p>
          This site provides general information. Reading it or requesting a
          consultation does not create an attorney-client relationship.
        </p>
      </div>
    </footer>
  );
}
