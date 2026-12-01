
import styles from "./experience.module.css";

export default function Experience() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <span className={styles.tag}>MY PROFESSIONAL JOURNEY</span>
        <h1>Work <span>Experience</span></h1>
        <p>My professional journey and career experience.</p>
      </div>

      <div className={styles.timeline}>
        <div className={styles.card}>
          <span className={styles.date}>FEBRUARY 2026 – PRESENT</span>
          <h2>Associate Software Engineer</h2>
          <h3>Dyashin Technosoft Pvt. Ltd.</h3>

          <p>
            Working on frontend development and building
            responsive, user-friendly web application interfaces.
          </p>

          <div className={styles.tags}>
            <span>React.js</span>
            <span>Next.js</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>SCSS</span>
            <span>Bootstrap</span>
            <span>Material UI</span>
          </div>
        </div>

        <div className={styles.card}>
          <span className={styles.date}>FEBRUARY 2024 – JUNE 2024</span>
          <h2>Customer Experience Agent</h2>
          <h3>Alorica</h3>

          <p>
            Worked in a customer experience role, developing
            communication, problem-solving and customer
            interaction skills.
          </p>

          <div className={styles.tags}>
            <span>Communication</span>
            <span>Problem Solving</span>
            <span>Customer Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
