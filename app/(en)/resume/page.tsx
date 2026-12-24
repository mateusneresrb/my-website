import { JsonLd } from "@/components/json-ld";
import { PageShell } from "@/components/page-shell";
import { Resume } from "@/components/resume";
import { pageMetadata, profileJsonLd } from "@/lib/seo";

export const revalidate = 86400;
export const metadata = pageMetadata("en", "/resume");

export default function Page() {
  return (
    <PageShell locale="en" path="/resume">
      <JsonLd data={profileJsonLd("en", "/resume")} />
      <Resume locale="en" />
    </PageShell>
  );
}
