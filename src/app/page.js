
import Link from "next/link";
import Image from "next/image";
import styles from "./home.module.css";

export default function Home() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <span className={styles.tag}>
          <span className={styles.dot}></span>
          WELCOME TO MY PORTFOLIO
        </span>

        <h1 className={styles.heading}>
          Hi, I'm
          <br />
          <span className={styles.name}>Sandeep R.</span>
        </h1>

        <h2 className={styles.role}>
          Associate Software Engineer
        </h2>

        <p className={styles.specialization}>
          Frontend Development <span>|</span> Full Stack Java Development
        </p>

        <p className={styles.description}>
          I build modern, responsive and user-friendly web
          applications. Currently working on frontend development
          with React and Next.js, while expanding my knowledge
          of backend development using Java and Spring Boot.
        </p>

        <div className={styles.buttons}>
          <Link href="/projects" className={styles.primaryButton}>
            Explore My Projects ↗
          </Link>

          <Link href="/contact" className={styles.secondaryButton}>
            Contact Me
          </Link>

          <a
            href="/resume.pdf"
            download="Sandeep_R_Resume.pdf"
            className={styles.secondaryButton}
          >
            Download Resume ↓
          </a>
        </div>

        <div className={styles.socialLinks}>
          <a
            href="https://github.com/sandeepravi1"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/sandeep-r-126759245/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className={styles.imageSection}>
        <div className={styles.imageGlow}>
          <div className={styles.imageCircle}>
            <Image
              src="/images/profile.png"
              alt="Sandeep R. - Software Developer"
              width={330}
              height={330}
              className={styles.profileImage}
              priority
            />
          </div>
        </div>

        <div className={styles.imageCaption}>
          <span className={styles.statusDot}></span>
          Open to opportunities
        </div>
      </div>
    </section>
  );
}
