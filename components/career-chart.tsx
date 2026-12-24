import type { CSSProperties } from "react";
import type { Dictionary } from "@/content/en";
import { site } from "@/content/site";
import { monthColumn } from "@/lib/dates";
import styles from "./career-chart.module.css";

type YearMonth = [year: number, month: number];

type ChartItem = {
  id: string;
  name: string;
  role?: string;
  style: string;
  row: number;
  from: YearMonth;
  to?: YearMonth;
};

const column = ([year, month]: YearMonth) => monthColumn(year, month, site.firstJobYear);

export const CareerChart = ({ text }: { text: Dictionary["resume"] }) => {
  const now = new Date();
  const today: YearMonth = [now.getUTCFullYear(), now.getUTCMonth() + 1];
  const yearCount = today[0] - site.firstJobYear + 1;
  const years = Array.from({ length: yearCount }, (_, index) => site.firstJobYear + index);
  const { roles } = text;
  const items: ChartItem[] = [
    {
      id: "futurium",
      name: "Futurium",
      style: styles.futurium,
      row: 1,
      from: [2016, 2],
      to: [2023, 1],
      role: roles.futurium,
    },
    {
      id: "pagbank",
      name: "PagBank",
      style: styles.pagbank,
      row: 1,
      from: [2023, 5],
      role: roles.pagbank,
    },
    {
      id: "upwork",
      name: "Upwork",
      style: styles.upwork,
      row: 2,
      from: [2019, 2],
      to: [2023, 5],
      role: roles.upwork,
    },
    {
      id: "vdclip",
      name: "VDClip",
      style: styles.vdclip,
      row: 2,
      from: [2024, 9],
      role: roles.vdclip,
    },
    {
      id: "education",
      name: text.degreeShort,
      style: styles.degree,
      row: 3,
      from: [2020, 1],
      to: [2024, 12],
      role: "Anhanguera",
    },
    { id: "turo", name: "Turo", style: styles.turo, row: 4, from: [2020, 3], to: [2020, 7] },
  ];

  return (
    <section
      className={styles.career}
      aria-label={text.career}
      style={{ "--year-count": yearCount } as CSSProperties}
    >
      <h2>
        {yearCount} {text.careerTitle}
      </h2>
      <ol className={styles.chart}>
        {items.map(({ id, name, role, style, row, from, to = today }) => (
          <li key={id} style={{ gridRow: row, gridColumn: `${column(from)} / ${column(to) + 1}` }}>
            <a href={`#${id}`} className={`${styles.bar} ${style}`}>
              <b>{name}</b>
              {role && <span>{role}</span>}
            </a>
          </li>
        ))}
      </ol>
      <div className={styles.years} aria-hidden="true">
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
    </section>
  );
};
