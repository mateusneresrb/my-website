import type { ReactNode } from "react";
import { getDictionary, type Locale, type SitePath } from "@/lib/i18n";
import { Footer } from "./footer";
import { Header } from "./header";

type PageShellProps = { locale: Locale; path: SitePath; children: ReactNode };

export const PageShell = ({ locale, path, children }: PageShellProps) => (
  <>
    <a className="skip-link" href="#content">
      {getDictionary(locale).header.skip}
    </a>
    <Header locale={locale} path={path} />
    <main id="content">{children}</main>
    <Footer locale={locale} />
  </>
);
