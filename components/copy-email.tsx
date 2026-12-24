"use client";

import { useRef, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import styles from "./footer.module.css";

type CopyEmailProps = {
  title: string;
  copy: string;
  copied: string;
  fallback: string;
  children: ReactNode;
};

export const CopyEmail = ({ title, copy, copied, fallback, children }: CopyEmailProps) => {
  const address = useRef<HTMLAnchorElement>(null);
  const [label, setLabel] = useState(copy);
  const [moved, setMoved] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setLabel(copied);
      setMoved(true);
    } catch {
      if (address.current) getSelection()?.selectAllChildren(address.current);
      setLabel(fallback);
    }
  };

  return (
    <>
      <svg viewBox="0 0 900 300" fill="none" aria-hidden="true">
        <path
          d="M0 280C60 276 86 226 128 206c40-19 74-14 104 12 30 27 70 56 130 62Z"
          fill="#0a3b33"
          stroke="#34d399"
          strokeWidth="2.5"
        />
        <path
          d="M386 280c34-14 50-66 62-122 12-58 30-118 74-124 40-5 66 26 84 70 20 50 30 116 74 146 30 20 90 28 220 30Z"
          fill="#0a4a3c"
          stroke="#34d399"
          strokeWidth="2.5"
        />
        <path d="M196 200 508 37" stroke="#cbd5e1" strokeWidth="1.5" />
        <g className={moved ? `${styles.car} ${styles.moved}` : styles.car}>
          <path d="M344 123v16" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="326" y="139" width="36" height="21" rx="6" fill="#facc15" />
          <path d="M331 145h7v7h-7zM341 145h7v7h-7zM351 145h7v7h-7z" fill="#0f172a" />
        </g>
        <path d="M0 280h900" stroke="#34d399" strokeWidth="1.5" />
      </svg>
      <div>
        <h2>{title}</h2>
        <p className={styles.mail}>
          <a ref={address} className={styles.address} href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <button type="button" className={styles.copy} onClick={copyAddress}>
            <span aria-live="polite">{label}</span>
          </button>
        </p>
        {children}
      </div>
    </>
  );
};
