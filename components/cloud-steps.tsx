"use client";

import { useState } from "react";
import { speechModels, stepLogos, stepServices } from "@/content/cloud";
import type { Dictionary } from "@/content/en";
import { CloudScreens } from "./cloud-screens";
import styles from "./cloud.module.css";
import { ServiceMark } from "./service-mark";

type CloudStepsProps = {
  label: string;
  steps: Dictionary["cloud"]["steps"];
  speechModelsName: string;
  screens: Dictionary["cloud"]["screens"];
};

export const CloudSteps = ({ label, steps, speechModelsName, screens }: CloudStepsProps) => {
  const [active, setActive] = useState(3);

  return (
    <>
      <div className={styles.steps} role="group" aria-label={label}>
        {steps.map((step, index) => (
          <button
            key={step.name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            <ServiceMark logo={stepLogos[index]} size={34} />
            <b>{step.name}</b>
          </button>
        ))}
      </div>
      <div className={styles.view}>
        <CloudScreens text={screens} active={active} />
        <div aria-live="polite">
          {steps.map((step, index) => (
            <div key={step.name} className={styles.description} hidden={index !== active}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <div className={styles.services}>
                {stepServices[index].map(({ name, logo, icon }) => (
                  <b key={name}>
                    <ServiceMark logo={logo} icon={icon} size={28} />
                    {name === speechModels ? speechModelsName : name}
                  </b>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
