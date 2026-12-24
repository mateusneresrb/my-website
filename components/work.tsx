import Image from "next/image";
import pagbankLogo from "@/assets/images/pagbank.png";
import { site } from "@/content/site";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { PaymentDemo } from "./payment-demo";
import { ReelDemo } from "./reel-demo";
import styles from "./work.module.css";

export const Work = ({ locale }: { locale: Locale }) => {
  const { work } = getDictionary(locale);
  const resume = localePath(locale, "/resume");

  return (
    <section className={`container ${styles.work}`} id="work">
      <h2>{work.title}</h2>
      <article className={`${styles.vdclip} on-dark`}>
        <div>
          <div className={styles.company}>
            <Image src="/logos/vdclip.svg" width={48} height={48} alt="" />
            <div>
              <h3>VDClip</h3>
              <p>{work.vdclip.role}</p>
            </div>
          </div>
          <p>{work.vdclip.summary}</p>
          <ul className={styles.points}>
            {work.vdclip.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className={styles.links}>
            <a href={site.vdclip}>{work.vdclip.visit}</a>
            <a href={`${resume}#vdclip`} aria-label={`${work.details}: VDClip`}>
              {work.details}
            </a>
          </p>
        </div>
        <ReelDemo text={work.reel} />
      </article>
      <article className={`${styles.pagbank} on-dark`}>
        <div>
          <div className={styles.company}>
            <Image src={pagbankLogo} width={48} height={48} alt="" />
            <div>
              <h3>PagBank</h3>
              <p>
                {work.pagbank.role}
                <br />
                {work.pagbank.since}
              </p>
            </div>
          </div>
          <p>{work.pagbank.summary}</p>
          <a href={`${resume}#pagbank`} aria-label={`${work.details}: PagBank`}>
            {work.details}
          </a>
        </div>
        <PaymentDemo text={work.payment} />
      </article>
    </section>
  );
};
