"use client";

import Image from "next/image";
import { useState } from "react";
import podcast from "@/assets/images/podcast-wide.jpg";
import type { Dictionary } from "@/content/en";
import styles from "./work.module.css";

const wideSizes = "(max-width: 760px) 90vw, 540px";

export const ReelDemo = ({ text }: { text: Dictionary["work"]["reel"] }) => {
  const [side, setSide] = useState<"a" | "b">("a");
  const [before, highlighted] = side === "a" ? text.leftCaption : text.rightCaption;

  return (
    <div className={styles.reel} data-s={side}>
      <div className={styles.wide}>
        <Image src={podcast} alt={text.wideAlt} sizes={wideSizes} />
        <div className={styles.crop}>
          <Image src={podcast} alt="" sizes={wideSizes} />
        </div>
        <div className={styles.frame} />
        <button
          type="button"
          className={`${styles.face} ${styles.left}`}
          aria-label={text.left}
          aria-pressed={side === "a"}
          onClick={() => setSide("a")}
        />
        <button
          type="button"
          className={`${styles.face} ${styles.right}`}
          aria-label={text.right}
          aria-pressed={side === "b"}
          onClick={() => setSide("b")}
        />
      </div>
      <div className={styles.clip}>
        <Image src={podcast} alt={text.clipAlt} sizes="800px" />
        <p>
          {before} <mark>{highlighted}</mark>
        </p>
      </div>
      <p className={styles.hint}>{text.hint}</p>
    </div>
  );
};
