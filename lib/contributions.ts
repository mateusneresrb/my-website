export type Contributions = { total: number; weeks: number[] };

const DAY = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="([^"]+)"/g;
const TOOLTIP = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g;
const TOTAL = /([\d,]+)\s+contributions?\s+in the last year/;

export const parseContributions = (html: string): Contributions => {
  const total = html.match(TOTAL)?.[1];
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(TOOLTIP)) {
    counts.set(id, Number.parseInt(text.replaceAll(",", ""), 10) || 0);
  }
  const days = [...html.matchAll(DAY)]
    .map(([, date, id]) => ({ date, count: counts.get(id) ?? 0 }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (!total || days.length === 0) {
    throw new Error("GitHub contributions page has an unexpected format");
  }

  const weeks: number[] = [];
  days.forEach(({ count }, index) => {
    const week = Math.floor(index / 7);
    weeks[week] = (weeks[week] ?? 0) + count;
  });
  return { total: Number(total.replaceAll(",", "")), weeks };
};
