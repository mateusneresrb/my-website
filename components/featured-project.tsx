"use client";

import Image from "next/image";
import { useState } from "react";
import studioClip1 from "@/assets/images/studio-clip-1.jpg";
import studioClip2 from "@/assets/images/studio-clip-2.jpg";
import studioClip3 from "@/assets/images/studio-clip-3.jpg";
import studioWide from "@/assets/images/studio-wide.jpg";
import editorScreen from "@/assets/images/vdclip-editor.jpg";
import mcpScreen from "@/assets/images/vdclip-mcp.jpg";
import type { Dictionary } from "@/content/en";
import { site } from "@/content/site";
import styles from "./portfolio.module.css";

const clips = [studioClip1, studioClip2, studioClip3];
const views = ["clips", "editor", "mcp"] as const;
const wideSizes = "(max-width: 760px) 290px, 450px";

export const FeaturedProject = ({ text }: { text: Dictionary["portfolio"]["vdclip"] }) => {
  const [view, setView] = useState<(typeof views)[number]>("clips");

  return (
    <article className={`${styles.featured} on-dark`} data-v={view}>
      <div className={styles.text}>
        <Image src="/logos/vdclip.svg" width={44} height={44} alt="" />
        <h3>VDClip</h3>
        <p>{text.summary}</p>
        <div className={styles.views}>
          {views.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === view}
              onClick={() => setView(name)}
            >
              {text[name]}
            </button>
          ))}
        </div>
        <a href={site.vdclip}>{text.visit}</a>
      </div>
      <div className={styles.screens}>
        <div className={styles.clips}>
          <Image src={studioWide} alt={text.wideAlt} sizes={wideSizes} />
          <div>
            {clips.map((clip, index) => (
              <Image key={clip.src} src={clip} alt={text.clipAlts[index]} sizes="140px" />
            ))}
          </div>
        </div>
        <div className={styles.editor}>
          <Image src={editorScreen} alt={text.editorAlt} sizes="720px" />
        </div>
        <div className={styles.mcp}>
          <Image src={mcpScreen} alt={text.mcpAlt} sizes={wideSizes} />
        </div>
      </div>
    </article>
  );
};
