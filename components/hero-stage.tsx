"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import pagbankLogo from "@/assets/images/pagbank.png";
import portrait from "@/assets/images/mateus-neres.jpg";
import type { Dictionary } from "@/content/en";
import { site } from "@/content/site";
import { pause } from "@/lib/motion";
import { endpoints, responses, source, type Endpoint } from "./hero-code";
import styles from "./hero.module.css";
import { Icon } from "./icon";

const tagStyles = [styles.tagTraveler, styles.tagFitness, styles.tagCoffee, styles.tagSpace];
const executedLines = [4, 6];

export const HeroStage = ({ text }: { text: Dictionary["hero"] }) => {
  const [endpoint, setEndpoint] = useState<Endpoint>("now");
  const [activeLine, setActiveLine] = useState(-1);
  const [answered, setAnswered] = useState(true);
  const [visibleLines, setVisibleLines] = useState(responses.now.length);
  const [litJobs, setLitJobs] = useState(0);
  const lastRun = useRef(0);

  const run = async (target: Endpoint) => {
    const id = ++lastRun.current;
    const isStale = () => id !== lastRun.current;
    setAnswered(false);
    setVisibleLines(0);
    setLitJobs(0);
    for (const line of executedLines) {
      setActiveLine(line);
      await pause(260);
      if (isStale()) return;
    }
    setActiveLine(-1);
    setAnswered(true);
    for (let count = 1; count <= responses[target].length; count++) {
      setVisibleLines(count);
      if (target === "now") setLitJobs(count);
      await pause(170);
      if (isStale()) return;
    }
    await pause(1200);
    if (!isStale()) setLitJobs(0);
  };

  const select = (target: Endpoint) => {
    setEndpoint(target);
    void run(target);
  };

  const jobClass = (position: number) => (litJobs >= position ? styles.lit : undefined);

  return (
    <div className={styles.stage}>
      <div className={styles.tags}>
        {text.tags.map((tag, index) => (
          <span key={tag} className={tagStyles[index]}>
            {tag}
          </span>
        ))}
      </div>
      <div className={styles.windowWrap}>
        <div className={styles.windowShadow} />
        <div className={`${styles.window} on-dark`}>
          <div className={styles.titleBar}>
            <u />
            <u />
            <u />
            <span>MateusController.java</span>
            <button type="button" className={styles.run} onClick={() => run(endpoint)}>
              {text.run}
            </button>
          </div>
          <pre>
            {source[endpoint].map((line, index) => (
              <span key={index} className={index === activeLine ? styles.hit : undefined}>
                {line}
              </span>
            ))}
          </pre>
          <div className={styles.tabs}>
            {endpoints.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === endpoint}
                onClick={() => select(name)}
              >
                /{name}
              </button>
            ))}
          </div>
          <pre className={styles.output} aria-live="polite">
            <span>
              GET /mateus/{endpoint} {answered && <em>200</em>}
            </span>
            {responses[endpoint].slice(0, visibleLines).map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </pre>
        </div>
      </div>
      <div className={styles.profile}>
        <header>
          <Image src={portrait} width={48} height={48} alt="" />
          <div>
            <strong>{site.name}</strong>@{site.githubUser}
          </div>
          <a href={site.linkedin}>{text.connect}</a>
        </header>
        <p className={jobClass(1)}>
          <Image src={pagbankLogo} width={22} height={22} alt="" />
          {text.pagbankRole}
        </p>
        <p className={jobClass(2)}>
          <Image src="/logos/vdclip.svg" width={22} height={22} alt="" />
          {text.vdclipRole}
        </p>
      </div>
      <div className={styles.pills}>
        <a className={styles.pill} href={site.repository} aria-label={text.star}>
          <Icon name="star" size={17} className={styles.star} />
        </a>
        <a className={styles.pill} href={site.support}>
          <Icon name="heart" size={16} className={styles.heart} />
          {text.support}
        </a>
      </div>
    </div>
  );
};
