import Image from "next/image";
import { infrastructureLogos, productionIcons, serviceGroups, studyIcons } from "@/content/cloud";
import { getDictionary, type Locale } from "@/lib/i18n";
import styles from "./cloud-summary.module.css";
import { Icon } from "./icon";
import { ServiceMark } from "./service-mark";

const areaIcons = [[], productionIcons, studyIcons];

export const CloudSummary = ({ locale, compact }: { locale: Locale; compact?: boolean }) => {
  const { cloud } = getDictionary(locale);

  return (
    <div className={compact ? styles.compact : undefined}>
      <div className={styles.board}>
        <h3>{cloud.servicesTitle}</h3>
        <div className={styles.groups}>
          {serviceGroups.map((services, index) => (
            <div key={cloud.groups[index]}>
              <h4>{cloud.groups[index]}</h4>
              <ul>
                {services.map(({ name, logo }) => (
                  <li key={name}>
                    <ServiceMark logo={logo} size={34} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.areas}>
        {cloud.areas.map((area, index) => (
          <div key={area.title}>
            <div className={styles.logos}>
              {index === 0 &&
                infrastructureLogos.map((logo) => (
                  <Image key={logo} src={`/logos/${logo}.svg`} width={34} height={34} alt="" />
                ))}
              {areaIcons[index].map((icon) => (
                <Icon key={icon} name={icon} size={34} />
              ))}
            </div>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
