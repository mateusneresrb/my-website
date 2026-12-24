export type TimelineEntry = { year: number; icon?: string; logo?: "pagbank" | "vdclip" };

export const timeline: TimelineEntry[] = [
  { year: 2000, icon: "baby" },
  { year: 2007, icon: "wifi" },
  { year: 2009, icon: "monitor" },
  { year: 2015, icon: "code-xml" },
  { year: 2016, icon: "pickaxe" },
  { year: 2017, icon: "school" },
  { year: 2019, icon: "globe" },
  { year: 2020, icon: "graduation-cap" },
  { year: 2022, icon: "shopping-bag" },
  { year: 2023, logo: "pagbank" },
  { year: 2024, logo: "vdclip" },
];

export const timelineStart = 2000;
export const timelineEnd = 2026;
