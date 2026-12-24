import { jobColors, matrixJobs, sharedTools } from "@/content/tools";
import { Icon } from "./icon";
import styles from "./skills-matrix.module.css";

export const SkillsMatrix = ({ toolLabel, yes }: { toolLabel: string; yes: string }) => (
  <div className={styles.matrix}>
    <table>
      <thead>
        <tr>
          <th scope="col">{toolLabel}</th>
          {matrixJobs.map(({ id, name }) => (
            <th key={id} scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sharedTools.map(({ name, icon, jobs }) => (
          <tr key={name}>
            <th scope="row">
              <Icon name={icon} size={22} />
              {name}
            </th>
            {matrixJobs.map(({ id }) => (
              <td key={id}>
                {jobs.includes(id) && (
                  <>
                    <i style={{ background: jobColors[id] }} />
                    <span className="sr-only">{yes}</span>
                  </>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
