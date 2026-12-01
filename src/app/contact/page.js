
import styles from "./contact.module.css";

export default function Contact() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <span className={styles.tag}>GET IN TOUCH</span>
        <h1>Let's <span>Connect</span></h1>
        <p>
          I'm open to software development opportunities.
          Feel free to reach out!
        </p>
      </div>

      <div className={styles.contactCard}>
        <div className={styles.contactItem}>
          <h3>Email</h3>
          <a href="mailto:sandeepr7531@gmail.com">
            sandeepr7531@gmail.com
          </a>
        </div>

        <div className={styles.contactItem}>
          <h3>GitHub</h3>
          <a
            href="https://github.com/sandeepravi1"
            target="_blank"
            rel="noreferrer"
          >
            Visit my GitHub ↗
          </a>
        </div>

        <div className={styles.contactItem}>
          <h3>LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/sandeep-r-126759245/"
            target="_blank"
            rel="noreferrer"
          >
            Visit my LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
