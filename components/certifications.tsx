import type { Dictionary } from "@/content/en";
import styles from "./certifications.module.css";
import { Icon } from "./icon";

export const Certifications = ({ items }: { items: Dictionary["resume"]["certifications"] }) => (
  <ul className={styles.list}>
    {items.map(({ name, date, text, aws }) => (
      <li key={name} className={aws ? styles.aws : undefined}>
        {aws && <Icon name="aws" size={52} />}
        <h3>{name}</h3>
        <p className={styles.date}>{date}</p>
        <p>{text}</p>
      </li>
    ))}
  </ul>
);
