
"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo} onClick={closeMenu}>
        SANDEEP<span>.</span>
      </Link>

      <button
        className={styles.menuButton}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`${styles.navLinks} ${menuOpen ? styles.showMenu : ""}`}>
        <Link href="/" onClick={closeMenu}>Home</Link>
        <Link href="/about" onClick={closeMenu}>About</Link>
        <Link href="/skills" onClick={closeMenu}>Skills</Link>
        <Link href="/experience" onClick={closeMenu}>Experience</Link>
        <Link href="/projects" onClick={closeMenu}>Projects</Link>
        <Link href="/contact" onClick={closeMenu}>Contact</Link>
      </div>

      <Link
        href="/contact"
        className={styles.contactButton}
        onClick={closeMenu}
      >
        Let's Talk
      </Link>
    </nav>
  );
}
