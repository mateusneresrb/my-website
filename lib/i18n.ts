import { en, type Dictionary } from "@/content/en";
import { pt } from "@/content/pt";

export type Locale = "en" | "pt";
export type SitePath = "/" | "/resume";

export const locales: Locale[] = ["en", "pt"];
export const sitePaths: SitePath[] = ["/", "/resume"];
export const languageTags: Record<Locale, string> = { en: "en", pt: "pt-BR" };

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export const getDictionary = (locale: Locale) => dictionaries[locale];

export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "pt" : "en");

export const localePath = (locale: Locale, path: SitePath) => {
  if (locale === "en") return path;
  return path === "/" ? "/pt" : `/pt${path}`;
};
