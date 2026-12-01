
import styles from "./projects.module.css";

const projects = [
  {
    title: "Learning Management System (LMS)",
    category: "Frontend Development",
    description:
      "Worked on frontend development of an LMS application, building responsive interfaces and improving existing modules.",
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "SCSS",
      "Bootstrap",
      "Material UI",
    ],
    status: "Professional Experience",
  },
  {
    title: "Personal Developer Portfolio",
    category: "Web Development",
    description:
      "A personal portfolio website showcasing my skills, professional experience, projects and contact information.",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "CSS",
    ],
    status: "Personal Project",
  },
];

export default function Projects() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <span className={styles.tag}>WHAT I'VE WORKED ON</span>
        <h1>My <span>Projects</span></h1>
        <p>A selection of my development work and personal projects.</p>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <div className={styles.card} key={project.title}>
            <span className={styles.status}>{project.status}</span>

            <h2>{project.title}</h2>

            <h3>{project.category}</h3>

            <p>{project.description}</p>

            <div className={styles.technologies}>
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
