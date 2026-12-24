import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locales, sitePaths } from "@/lib/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      lastModified: site.updatedAt,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
