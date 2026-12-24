import { getDictionary, type Locale } from "@/lib/i18n";
import { About } from "./about";
import { Cloud } from "./cloud";
import { Hero } from "./hero";
import { Portfolio } from "./portfolio";
import { Timeline } from "./timeline";
import { Tools } from "./tools";
import { Work } from "./work";

export const Home = ({ locale }: { locale: Locale }) => {
  const text = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} />
      <Work locale={locale} />
      <Cloud locale={locale} />
      <About locale={locale} />
      <Tools text={text.tools} />
      <Timeline text={text.timeline} />
      <Portfolio text={text.portfolio} />
    </>
  );
};
