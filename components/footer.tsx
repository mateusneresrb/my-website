import { site } from "@/content/site";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { CopyEmail } from "./copy-email";
import styles from "./footer.module.css";

export const Footer = ({ locale }: { locale: Locale }) => {
  const { footer, header } = getDictionary(locale);

  return (
    <footer className={styles.footer}>
      <CopyEmail
        title={footer.title}
        copy={footer.copy}
        copied={footer.copied}
        fallback={footer.copyFallback}
      >
        <p className={styles.links}>
          <span>{footer.location}</span>
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.github}>GitHub</a>
          <a href={localePath(locale, "/resume")}>{header.resume}</a>
          <span className={styles.copyright}>
            © {new Date().getUTCFullYear()} {site.name}
          </span>
        </p>
        <p className={styles.credit}>
          {footer.creditBefore} <a href={site.originalDesign}>{footer.creditLink}</a>
          {footer.creditAfter}
        </p>
      </CopyEmail>
    </footer>
  );
};
