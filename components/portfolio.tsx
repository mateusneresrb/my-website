"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/content/en";
import { projects, type ProjectKind } from "@/content/projects";
import { prefersReducedMotion } from "@/lib/motion";
import { FeaturedProject } from "./featured-project";
import filterStyles from "./filter.module.css";
import { Icon } from "./icon";
import styles from "./portfolio.module.css";
import { ProjectCard } from "./project-card";

type Filter = ProjectKind | "all";

const CARD_STEP = 380;
const filters: Filter[] = ["all", "products", "automation", "university"];
const kinds: ProjectKind[] = ["products", ...projects.map((project) => project.kind)];
const countFor = (filter: Filter) =>
  filter === "all" ? kinds.length : kinds.filter((kind) => kind === filter).length;

export const Portfolio = ({ text }: { text: Dictionary["portfolio"] }) => {
  const [filter, setFilter] = useState<Filter>("all");
  const row = useRef<HTMLUListElement>(null);
  const isHidden = (kind: ProjectKind) => filter !== "all" && filter !== kind;

  const scroll = (left: number) =>
    row.current?.scrollBy({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });

  const select = (next: Filter) => {
    setFilter(next);
    if (row.current) row.current.scrollLeft = 0;
  };

  return (
    <section className={styles.portfolio} id="portfolio">
      <div className="container">
        <div className={filterStyles.header}>
          <h2>{text.title}</h2>
          <div className={styles.arrows}>
            <button type="button" aria-label={text.previous} onClick={() => scroll(-CARD_STEP)}>
              <Icon name="arrow-left" size={22} />
            </button>
            <button type="button" aria-label={text.next} onClick={() => scroll(CARD_STEP)}>
              <Icon name="arrow-right" size={22} />
            </button>
          </div>
        </div>
        <div
          className={`${filterStyles.group} ${styles.filters}`}
          role="group"
          aria-label={text.filterLabel}
        >
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              className={filterStyles.option}
              aria-pressed={name === filter}
              onClick={() => select(name)}
            >
              {text[name]} {countFor(name)}
            </button>
          ))}
        </div>
      </div>
      <ul className={styles.row} ref={row} tabIndex={0} aria-label={text.list}>
        <li hidden={isHidden("products")}>
          <FeaturedProject text={text.vdclip} />
        </li>
        {projects.map((project) => (
          <li key={project.id} hidden={isHidden(project.kind)}>
            <ProjectCard
              project={project}
              name={project.id === "turo" ? text.turoName : project.name}
              text={text.projects[project.id]}
              year={project.id === "futurium" ? text.futuriumYears : project.year}
              action={text.seeCode}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};
