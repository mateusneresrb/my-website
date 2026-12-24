"use client";

import { useState, type CSSProperties } from "react";
import { jobColors, tools, type Job } from "@/content/tools";
import type { Dictionary } from "@/content/en";
import filterStyles from "./filter.module.css";
import { Icon } from "./icon";
import styles from "./tools.module.css";

export const Tools = ({ text }: { text: Dictionary["tools"] }) => {
  const [job, setJob] = useState<Job | "all">("all");
  const options: { id: Job | "all"; name: string }[] = [
    { id: "all", name: text.everything },
    { id: "vdclip", name: "VDClip" },
    { id: "pagbank", name: "PagBank" },
    { id: "upwork", name: text.freelance },
    { id: "futurium", name: "Futurium" },
  ];
  const isUsed = (jobs: Job[]) => job !== "all" && jobs.includes(job);
  const used = tools.filter((tool) => isUsed(tool.jobs)).length;
  const jobName = options.find((option) => option.id === job)?.name;
  const highlight = job === "all" ? undefined : ({ "--cc": jobColors[job] } as CSSProperties);

  return (
    <section className={`container ${styles.tools}`} data-c={job} style={highlight}>
      <h2>{text.title}</h2>
      <div
        className={`${filterStyles.group} ${styles.filters}`}
        role="group"
        aria-label={text.filterLabel}
      >
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={filterStyles.option}
            aria-pressed={option.id === job}
            onClick={() => setJob(option.id)}
          >
            {option.name}
          </button>
        ))}
      </div>
      <ul className={styles.grid}>
        {tools.map((tool) => (
          <li key={tool.name} className={isUsed(tool.jobs) ? styles.used : undefined}>
            <Icon name={tool.icon} size={30} />
            {tool.name}
          </li>
        ))}
      </ul>
      <p className={styles.count} role="status">
        {job === "all" ? `${tools.length} ${text.countAll}` : `${used} ${text.countAt} ${jobName}.`}
      </p>
    </section>
  );
};
