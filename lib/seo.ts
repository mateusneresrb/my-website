import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import {
  getDictionary,
  languageTags,
  locales,
  localePath,
  otherLocale,
  type Locale,
  type SitePath,
} from "./i18n";

const openGraphLocales: Record<Locale, string> = { en: "en_US", pt: "pt_BR" };
const personId = `${site.url}/#person`;

export const absoluteUrl = (locale: Locale, path: SitePath) =>
  new URL(localePath(locale, path), site.url).toString();

export const languageAlternates = (path: SitePath) => ({
  ...Object.fromEntries(locales.map((locale) => [languageTags[locale], absoluteUrl(locale, path)])),
  "x-default": absoluteUrl("en", path),
});

export const pageMetadata = (locale: Locale, path: SitePath): Metadata => {
  const { meta } = getDictionary(locale);
  const title = path === "/" ? meta.homeTitle : meta.resumeTitle;
  const description = path === "/" ? meta.homeDescription : meta.resumeDescription;
  const url = absoluteUrl(locale, path);
  const image = {
    url: `/social/${path === "/" ? "mateus-neres" : "resume"}-${locale}.png`,
    width: 1200,
    height: 630,
    alt: path === "/" ? meta.socialImageAlt : meta.resumeTitle,
  };

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    other: { google: "notranslate" },
    authors: [{ name: site.name, url: site.url }],
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "profile",
      firstName: "Mateus",
      lastName: "Neres",
      username: site.githubUser,
      siteName: site.name,
      title,
      description,
      url,
      locale: openGraphLocales[locale],
      alternateLocale: openGraphLocales[otherLocale(locale)],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
};

const person = (locale: Locale) => {
  const { meta, resume } = getDictionary(locale);
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    alternateName: site.fullName,
    url: site.url,
    image: `${site.url}/mateus-neres.jpg`,
    email: `mailto:${site.email}`,
    jobTitle: meta.jobTitle,
    description: meta.homeDescription,
    homeLocation: { "@type": "City", name: "Rio de Janeiro" },
    worksFor: [
      { "@type": "Organization", name: "PagBank", url: "https://pagbank.com.br" },
      { "@type": "Organization", name: "VDClip", url: site.vdclip },
    ],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Anhanguera Educacional" },
    hasCredential: resume.certifications.map(({ name, text }) => ({
      "@type": "EducationalOccupationalCredential",
      name,
      description: text,
    })),
    knowsLanguage: [...Object.values(languageTags), "es"],
    knowsAbout: ["Java", "Spring", "Python", "AWS", "Terraform", "Apache Kafka", "LLM", "MCP"],
    sameAs: [site.github, site.linkedin],
  };
};

export const profileJsonLd = (locale: Locale, path: SitePath) => {
  const { meta, portfolio } = getDictionary(locale);
  const url = absoluteUrl(locale, path);
  const profile = {
    "@type": "ProfilePage",
    "@id": `${url}#page`,
    url,
    name: path === "/" ? meta.homeTitle : meta.resumeTitle,
    inLanguage: languageTags[locale],
    dateModified: site.updatedAt,
    isPartOf: { "@id": `${site.url}/#website` },
    mainEntity: person(locale),
  };
  const website = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: Object.values(languageTags),
    publisher: { "@id": personId },
  };
  const work = {
    "@type": "ItemList",
    name: portfolio.list,
    itemListElement: projects.map(({ id, name, url: codeUrl }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name,
        description: portfolio.projects[id],
        creator: { "@id": personId },
        ...(codeUrl && { url: codeUrl }),
      },
    })),
  };
  return {
    "@context": "https://schema.org",
    "@graph": path === "/" ? [website, profile, work] : [website, profile],
  };
};
