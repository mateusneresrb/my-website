import Image from "next/image";
import type { Project } from "@/content/projects";
import styles from "./project-card.module.css";

type ProjectCardProps = {
  project: Project;
  name: string;
  text: string;
  year: string;
  action: string;
};

export const ProjectCard = ({ project, name, text, year, action }: ProjectCardProps) => (
  <article className={styles.card} data-color={project.color} data-tilt={project.tilt}>
    <div className={styles.image}>
      <Image src={project.image} alt="" sizes="350px" />
    </div>
    <div className={styles.body}>
      <h3>{name}</h3>
      <p className={styles.text}>{text}</p>
      <p className={styles.tech}>{project.tech}</p>
      <footer>
        <span>{year}</span>
        {project.url && (
          <a href={project.url} aria-label={`${action}: ${name}`}>
            {action}
          </a>
        )}
      </footer>
    </div>
  </article>
);
