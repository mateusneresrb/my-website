export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const pause = (milliseconds: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, prefersReducedMotion() ? 0 : milliseconds));
