import Image from "next/image";
import portrait from "@/assets/images/mateus-neres.jpg";
import { site } from "@/content/site";
import { yearsSince } from "@/lib/dates";
import { getContributions } from "@/lib/github";
import { getDictionary, languageTags, type Locale } from "@/lib/i18n";
import styles from "./about.module.css";
import photoStyles from "./photo.module.css";

export const About = async ({ locale }: { locale: Locale }) => {
  const { about } = getDictionary(locale);
  const { total, weeks } = await getContributions();
  const now = new Date();
  const busiest = Math.max(...weeks);
  const facts = [
    { value: yearsSince(site.birthDate, now), label: about.age },
    { value: 3, label: about.languages },
    { value: 1, label: about.dog },
  ];

  return (
    <section className={`container ${styles.about}`} id="about">
      <h2 className="sr-only">{about.title}</h2>
      <div className={styles.intro}>
        <div className={photoStyles.photo}>
          <Image src={portrait} alt={site.name} sizes="(max-width: 760px) 90vw, 350px" />
        </div>
        <div>
          <strong className={styles.years}>
            {now.getUTCFullYear() - site.firstCodeYear} {about.years}
          </strong>
          <p className={styles.headline}>{about.headline}</p>
          <p>{about.text}</p>
          <div className={styles.facts}>
            {facts.map(({ value, label }) => (
              <span key={label}>
                <b>{value}</b>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.github}>
        <div
          className={styles.bars}
          role="img"
          aria-label={`${about.contributionsChart} ${busiest}.`}
        >
          {weeks.map((count, index) => (
            <i
              key={index}
              className={count === busiest ? styles.peak : undefined}
              style={{ height: `${Math.max(3, Math.round((count / busiest) * 100))}%` }}
            />
          ))}
        </div>
        <p>
          <b>
            {total.toLocaleString(languageTags[locale])} {about.contributions}
          </b>{" "}
          {about.contributionsPeriod}
        </p>
      </div>
    </section>
  );
};
