
import styles from "./skills.module.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaCode,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiSass,
  SiMui,
  SiSpringboot,
  SiMysql,
  SiPostman,
  SiDbeaver,
  SiGitlab,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript", icon: FaJs },
      { name: "React.js", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Bootstrap", icon: FaBootstrap },
      { name: "SCSS", icon: SiSass },
      { name: "Material UI", icon: SiMui },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: SiSpringboot },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "SQL", icon: SiMysql },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "GitLab", icon: SiGitlab },
      { name: "VS Code", icon: FaCode },
      { name: "Postman", icon: SiPostman },
      { name: "DBeaver", icon: SiDbeaver },
    ],
  },
];

export default function Skills() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <span className={styles.tag}>MY TECHNICAL EXPERTISE</span>
        <h1>My <span>Skills</span></h1>
        <p>Technologies and tools I work with and continue to develop.</p>
      </div>

      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <div className={styles.card} key={group.title}>
            <h2>{group.title}</h2>

            <div className={styles.skillList}>
              {group.skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div className={styles.skill} key={skill.name}>
                    <Icon className={styles.skillIcon} />
                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
