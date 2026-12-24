export const yearsSince = (date: string, now: Date) => {
  const start = new Date(`${date}T00:00:00Z`);
  const years = now.getUTCFullYear() - start.getUTCFullYear();
  const reached =
    now.getUTCMonth() > start.getUTCMonth() ||
    (now.getUTCMonth() === start.getUTCMonth() && now.getUTCDate() >= start.getUTCDate());
  return reached ? years : years - 1;
};

export const monthColumn = (year: number, month: number, firstYear: number) =>
  (year - firstYear) * 12 + month;
