import { site } from "@/content/site";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { Button } from "./button";
import styles from "./hero.module.css";
import { HeroStage } from "./hero-stage";

export const Hero = ({ locale }: { locale: Locale }) => {
  const { header, hero } = getDictionary(locale);

  return (
    <div className={`container ${styles.hero}`}>
      <div>
        <p className={styles.location}>{hero.location}</p>
        <h1>
          {hero.greeting && `${hero.greeting} `}
          <em>{site.name}</em>, <span className={styles.role}>{hero.role}</span>
        </h1>
        <p className="lead">{hero.lead}</p>
        <div className={styles.actions}>
          <Button href={`mailto:${site.email}`} label={header.letsWork} />
          <Button href={localePath(locale, "/resume")} label={header.resume} tone="outline" />
        </div>
      </div>
      <HeroStage text={hero} />
    </div>
  );
};
