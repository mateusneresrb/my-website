import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#047857",
    icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  };
}
