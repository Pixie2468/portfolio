import type { MetadataRoute } from "next";
import { journalEntries } from "@/content/journal";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

const SITE_LAST_MODIFIED = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.siteUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
      ...(siteConfig.portrait.src
        ? { images: [`${siteConfig.siteUrl}${siteConfig.portrait.src}`] }
        : {}),
    },
    ...["/work", "/journal", "/about", "/contact"].map((route) => ({
      url: `${siteConfig.siteUrl}${route}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.siteUrl}/work/${project.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const journalRoutes: MetadataRoute.Sitemap = journalEntries.map((entry) => ({
    url: `${siteConfig.siteUrl}/journal/${entry.slug}`,
    lastModified: entry.updatedAt ?? entry.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}
