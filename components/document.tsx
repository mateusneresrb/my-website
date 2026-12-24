import { JetBrains_Mono, Mona_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { languageTags, type Locale } from "@/lib/i18n";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  preload: false,
});

const themeScript = `(()=>{let t;try{t=localStorage.getItem("theme")}catch{}
document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`;

export const Document = ({ locale, children }: { locale: Locale; children: ReactNode }) => (
  <html
    lang={languageTags[locale]}
    translate="no"
    className={`${mona.variable} ${jetbrains.variable}`}
    data-theme="light"
    data-scroll-behavior="smooth"
    suppressHydrationWarning
  >
    <body>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      {children}
    </body>
  </html>
);
