import type { Metadata } from "next";
import { Button } from "@/components/button";
import { Document } from "@/components/document";
import styles from "@/components/not-found.module.css";
import { getDictionary, languageTags, localePath, locales } from "@/lib/i18n";

export const metadata: Metadata = { title: getDictionary("en").notFound.title };

export default function GlobalNotFound() {
  return (
    <Document locale="en">
      <main className={`container ${styles.page}`}>
        {locales.map((locale, index) => {
          const { notFound } = getDictionary(locale);
          const Title = index === 0 ? "h1" : "h2";
          return (
            <section key={locale} lang={languageTags[locale]}>
              <Title>{notFound.title}</Title>
              <p className="lead">{notFound.text}</p>
              <Button
                href={localePath(locale, "/")}
                label={notFound.home}
                tone={index === 0 ? undefined : "outline"}
              />
            </section>
          );
        })}
      </main>
    </Document>
  );
}
