import styles from "./button.module.css";

type ButtonProps = {
  href: string;
  label: string;
  tone?: "outline" | "light";
  download?: boolean;
};

export const Button = ({ href, label, tone, download }: ButtonProps) => (
  <a className={styles.button} href={href} data-tone={tone} download={download}>
    {label}
  </a>
);
