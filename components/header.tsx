import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import {
  getDictionary,
  languageTags,
  localePath,
  otherLocale,
  type Locale,
  type SitePath,
} from "@/lib/i18n";
import styles from "./header.module.css";
import { Icon } from "./icon";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export const Header = ({ locale, path }: { locale: Locale; path: SitePath }) => {
  const text = getDictionary(locale).header;
  const home = localePath(locale, "/");
  const resume = localePath(locale, "/resume");
  const other = otherLocale(locale);
  const translated = { href: localePath(other, path), lang: languageTags[other] };

  return (
    <header className={styles.header}>
      <div>
        <Link href={home}>
          <Image src="/logo.svg" alt={text.home} width={42} height={42} loading="eager" />
        </Link>
        <nav aria-label={text.navigation}>
          <Link href={`${home}#work`}>{text.work}</Link>
          <Link href={`${home}#about`}>{text.about}</Link>
          <Link href={`${home}#portfolio`}>{text.portfolio}</Link>
          <Link href={resume}>{text.resume}</Link>
        </nav>
        <div className={styles.controls}>
          <a
            className={styles.icon}
            href={translated.href}
            hrefLang={translated.lang}
            lang={translated.lang}
            aria-label={`${other.toUpperCase()}: ${text.otherLanguage}`}
          >
            {other.toUpperCase()}
          </a>
          <ThemeToggle label={text.theme} className={styles.icon} />
          <a className={`${styles.icon} ${styles.github}`} href={site.github} aria-label="GitHub">
            <Icon name="github" size={20} />
          </a>
          <a className={styles.cta} href={`mailto:${site.email}`}>
            {text.letsWork}
          </a>
          <MobileMenu
            openLabel={text.openMenu}
            closeLabel={text.closeMenu}
            links={[
              { label: text.menuHome, href: home },
              { label: text.resume, href: resume },
              { label: "GitHub", href: site.github },
              { label: "LinkedIn", href: site.linkedin },
              { label: text.otherLanguage, ...translated },
            ]}
          />
        </div>
      </div>
    </header>
  );
};
