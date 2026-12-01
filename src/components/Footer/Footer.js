
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <Link href="/" className={styles.logo}>
          SANDEEP<span>.</span>
        </Link>

        <p>
          Building modern web experiences with passion and creativity.
        </p>

        <div className={styles.links}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className={styles.bottom}>
         © 2026 Sandeep R. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
