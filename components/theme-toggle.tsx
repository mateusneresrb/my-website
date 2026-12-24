"use client";

import styles from "./theme-toggle.module.css";
import { Icon } from "./icon";

const switchTheme = () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.warn("The theme will reset on the next visit:", error);
  }
};

export const ThemeToggle = ({ label, className }: { label: string; className: string }) => (
  <button type="button" className={className} aria-label={label} onClick={switchTheme}>
    <Icon name="moon" size={20} className={styles.moon} />
    <Icon name="sun" size={20} className={styles.sun} />
  </button>
);
