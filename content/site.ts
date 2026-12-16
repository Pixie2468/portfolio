import siteData from "../data/site.json";

export interface SiteConfig {
  name: string;
  owner: string;
  role: string;
  location: string;
  siteUrl: string;
  email: string;
  phone?: string | null;
  portrait: {
    src: string | null;
    alt: string;
    caption: string;
  };
  links: {
    github: string | null;
    linkedin: string | null;
    resume: string | null;
    aplabz?: string | null;
  };
  focusAreas: string[];
  hero: {
    indexLabel: string;
    headline: string;
    supportingCopy: string;
  };
  nav: Array<{
    href: string;
    label: string;
  }>;
}

function resolveSiteUrl(fallback: string): string {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

  return (envUrl ?? fallback).replace(/\/+$/, "");
}

const rawSite = siteData as SiteConfig;

export const siteConfig: SiteConfig = {
  ...rawSite,
  siteUrl: resolveSiteUrl(rawSite.siteUrl),
};
