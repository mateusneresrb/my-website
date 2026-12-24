import { Home } from "@/components/home";
import { JsonLd } from "@/components/json-ld";
import { PageShell } from "@/components/page-shell";
import { pageMetadata, profileJsonLd } from "@/lib/seo";

export const revalidate = 86400;
export const metadata = pageMetadata("en", "/");

export default function Page() {
  return (
    <PageShell locale="en" path="/">
      <JsonLd data={profileJsonLd("en", "/")} />
      <Home locale="en" />
    </PageShell>
  );
}
