import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import styles from "./Brand.module.css";

export default function Brand() {
  return (
    <Link href="/" aria-label={site.name + " home"} className={styles.brand}>
      <Image src="/mark.svg" width={68} height={54} alt="" unoptimized />
      <span>
        Arizona<small>Bankruptcy Advocates</small>
      </span>
    </Link>
  );
}
