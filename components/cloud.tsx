import { getDictionary, type Locale } from "@/lib/i18n";
import { CloudSteps } from "./cloud-steps";
import { CloudSummary } from "./cloud-summary";
import styles from "./cloud.module.css";

export const Cloud = ({ locale }: { locale: Locale }) => {
  const { cloud } = getDictionary(locale);

  return (
    <section className={styles.cloud} id="ai">
      <div className="container">
        <h2>{cloud.title}</h2>
        <p className="lead">{cloud.lead}</p>
        <CloudSteps
          label={cloud.stepsLabel}
          steps={cloud.steps}
          speechModelsName={cloud.speechModels}
          screens={cloud.screens}
        />
        <CloudSummary locale={locale} />
      </div>
    </section>
  );
};
