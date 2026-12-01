
import styles from "./about.module.css";

export default function About() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <span className={styles.tag}>GET TO KNOW ME</span>

        <h1>
          About <span>Me</span>
        </h1>

        <p>
          I'm Sandeep R., an Associate Software Engineer
          interested in building modern web applications.
          I enjoy working on frontend development and
          expanding my knowledge of full-stack development.
        </p>

        <p>
          My current work involves frontend development,
          where I work with modern web technologies to
          build responsive and user-friendly interfaces.
        </p>
      </div>

      <div className={styles.details}>
        <div className={styles.card}>
          <h3>Education</h3>
          <p>B.Tech - Information Science and Technology</p>
          <span>Presidency University | 2023</span>
        </div>

        <div className={styles.card}>
          <h3>Current Position</h3>
          <p>Associate Software Engineer</p>
          <span>Dyashin Technosoft Pvt. Ltd.</span>
        </div>

        <div className={styles.card}>
          <h3>Career Interests</h3>
          <p>Frontend & Full Stack Development</p>
          <span>React.js | Next.js | Java</span>
        </div>
      </div>
    </section>
  );
}
