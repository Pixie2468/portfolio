import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.owner} — ${siteConfig.role}`,
    short_name: siteConfig.owner,
    description: siteConfig.hero.supportingCopy,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F4EC",
    theme_color: "#F7F4EC",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
