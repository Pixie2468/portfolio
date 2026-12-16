import type { MetadataRoute } from "next";
import { journalEntries } from "@/content/journal";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/journal", "/about", "/contact"].map(
    (route) => ({
      url: `${siteConfig.siteUrl}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    }),
  );

  const projectRoutes = projects.map((project) => ({
    url: `${siteConfig.siteUrl}/work/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const journalRoutes = journalEntries.map((entry) => ({
    url: `${siteConfig.siteUrl}/journal/${entry.slug}`,
    lastModified: entry.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}
