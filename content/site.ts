import siteData from "../data/site.json";

export interface SiteConfig {
  name: string;
  owner: string;
  role: string;
  siteUrl: string;
  email: string;
  portrait: {
    src: string | null;
    alt: string;
    caption: string;
  };
  links: {
    github: string | null;
    linkedin: string | null;
    resume: string | null;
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

const rawSite = siteData as SiteConfig;

export const siteConfig: SiteConfig = {
  ...rawSite,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? rawSite.siteUrl,
};
