import Image from "next/image";
import portrait from "@/assets/images/mateus-neres.jpg";
import { site } from "@/content/site";
import { alsoUsed } from "@/content/tools";
import { getDictionary, type Locale } from "@/lib/i18n";
import { Button } from "./button";
import { CareerChart } from "./career-chart";
import { Certifications } from "./certifications";
import { CloudSummary } from "./cloud-summary";
import { Jobs } from "./jobs";
import photoStyles from "./photo.module.css";
import styles from "./resume-page.module.css";
import { SectionNav } from "./section-nav";
import { SkillsMatrix } from "./skills-matrix";

const resumeFiles: Record<Locale, string> = {
  en: "/mateus-neres-resume.pdf",
  pt: "/mateus-neres-curriculo.pdf",
};

export const Resume = ({ locale }: { locale: Locale }) => {
  const { resume } = getDictionary(locale);
  const { sections } = resume;
  const links = Object.entries(sections).map(([id, label]) => ({ id, label }));

  return (
    <div className="container">
      <div className={styles.intro}>
        <div>
          <h1>{site.name}</h1>
          <p className="lead">{resume.lead}</p>
          <div className={styles.actions}>
            <Button href={resumeFiles[locale]} label={resume.download} download />
            <a className={styles.link} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className={styles.link} href={site.linkedin}>
              LinkedIn
            </a>
            <a className={styles.link} href={site.github}>
              GitHub
            </a>
          </div>
        </div>
        <div className={`${photoStyles.photo} ${styles.portrait}`}>
          <Image src={portrait} alt={site.name} sizes="250px" loading="eager" />
        </div>
      </div>
      <CareerChart text={resume} />
      <div className={styles.columns}>
        <section id="experience">
          <h2>{sections.experience}</h2>
          <Jobs text={resume} />
        </section>
        <aside className={styles.sidebar}>
          <SectionNav label={resume.onThisPage} links={links} />
          <Button href={resumeFiles[locale]} label={resume.download} tone="outline" download />
        </aside>
      </div>
      <section className={styles.section} id="cloud">
        <h2>{sections.cloud}</h2>
        <CloudSummary locale={locale} compact />
      </section>
      <section className={styles.section} id="certifications">
        <h2>{sections.certifications}</h2>
        <Certifications items={resume.certifications} />
      </section>
      <section className={styles.section} id="skills">
        <h2>{resume.skillsTitle}</h2>
        <SkillsMatrix toolLabel={resume.tool} yes={resume.yes} />
      </section>
      <div className={styles.bottom}>
        <section id="education">
          <h2>{sections.education}</h2>
          <h3>{resume.degree}</h3>
          <p>{resume.school}</p>
        </section>
        <section id="languages">
          <h2>{sections.languages}</h2>
          <ul>
            {resume.spoken.map(({ name, level }) => (
              <li key={name}>
                <b>{name}</b>
                {level}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{resume.alsoUsed}</h2>
          <p>{alsoUsed}</p>
        </section>
      </div>
    </div>
  );
};
