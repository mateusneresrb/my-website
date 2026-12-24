import Image, { type StaticImageData } from "next/image";
import pagbankLogo from "@/assets/images/pagbank.png";
import type { Dictionary } from "@/content/en";
import { jobStacks } from "@/content/tools";
import styles from "./jobs.module.css";

const currentJobs: { id: "vdclip" | "pagbank"; name: string; logo: string | StaticImageData }[] = [
  { id: "vdclip", name: "VDClip", logo: "/logos/vdclip.svg" },
  { id: "pagbank", name: "PagBank", logo: pagbankLogo },
];

const pastJobs = [
  { id: "upwork", name: "Upwork" },
  { id: "turo", name: "Turo" },
  { id: "futurium", name: "Futurium" },
] as const;

export const Jobs = ({ text }: { text: Dictionary["resume"] }) => (
  <>
    {currentJobs.map(({ id, name, logo }) => (
      <article key={id} id={id} className={`${styles.current} ${styles[id]} on-dark`}>
        <header>
          <Image src={logo} width={46} height={46} alt="" />
          <div>
            <h3>{name}</h3>
            <p>{text.roles[id]}</p>
          </div>
          <span className={styles.period}>{text[id].period}</span>
        </header>
        <ul>
          {text[id].points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className={styles.stack}>{jobStacks[id]}</p>
      </article>
    ))}
    {pastJobs.map(({ id, name }) => (
      <article key={id} id={id} className={styles.past}>
        <p className={styles.dates}>
          {text[id].from}
          <br />
          {text[id].to}
        </p>
        <div>
          <h3>{name}</h3>
          <p className={styles.role}>{text.roles[id]}</p>
          <p>{text[id].text}</p>
          <p className={styles.stack}>{jobStacks[id]}</p>
        </div>
      </article>
    ))}
  </>
);
