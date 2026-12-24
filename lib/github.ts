import { site } from "@/content/site";
import snapshot from "@/content/contributions.json";
import { parseContributions, type Contributions } from "./contributions";

const ONE_DAY = 86400;

const fetchContributions = async (): Promise<Contributions> => {
  const response = await fetch(`https://github.com/users/${site.githubUser}/contributions`, {
    next: { revalidate: ONE_DAY },
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return parseContributions(await response.text());
};

export const getContributions = async (): Promise<Contributions> => {
  try {
    return await fetchContributions();
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Using the saved GitHub contributions:", error);
    return snapshot;
  }
};
