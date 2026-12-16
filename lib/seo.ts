import type { Metadata } from "next";
import type { JournalEntry } from "@/content/journal";
import { profileContent } from "@/content/profile";
import type { ProjectCaseStudy } from "@/content/projects";
import { siteConfig } from "@/content/site";

export function absoluteUrl(path = "/"): string {
  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  if (!path || path === "/") {
    return base;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  noIndex?: boolean;
  hasSegmentOgImage?: boolean;
}

export function truncateMetaDescription(text: string, maxLength = 158): string {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= maxLength) {
    return clean;
  }
  const clipped = clean.slice(0, maxLength - 1);
  const lastSpace = clipped.lastIndexOf(" ");
  return `${(lastSpace > 80 ? clipped.slice(0, lastSpace) : clipped).trimEnd()}…`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  section,
  tags,
  noIndex = false,
  hasSegmentOgImage = false,
}: BuildPageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = path === "/" ? title : `${title} — ${siteConfig.owner}`;
  const cleanDescription = truncateMetaDescription(description);
  const defaultOgImages = hasSegmentOgImage
    ? undefined
    : [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ];

  return {
    title: path === "/" ? { absolute: title } : title,
    description: cleanDescription,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph:
      type === "article"
        ? {
            type: "article",
            url,
            siteName: siteConfig.owner,
            locale: "en_US",
            title: fullTitle,
            description: cleanDescription,
            publishedTime,
            modifiedTime,
            authors: [siteConfig.owner],
            section,
            tags,
            ...(defaultOgImages ? { images: defaultOgImages } : {}),
          }
        : {
            type,
            url,
            siteName: siteConfig.owner,
            locale: "en_US",
            title: fullTitle,
            description: cleanDescription,
            ...(defaultOgImages ? { images: defaultOgImages } : {}),
          },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: cleanDescription,
      ...(defaultOgImages ? { images: [absoluteUrl("/opengraph-image")] } : {}),
    },
  };
}

export function getPersonNode(includeDetails = false) {
  const sameAs = [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.aplabz,
  ].filter((item): item is string => Boolean(item));

  return {
    "@type": "Person",
    "@id": `${absoluteUrl("/")}#person`,
    name: siteConfig.owner,
    url: absoluteUrl("/"),
    jobTitle: siteConfig.role,
    email: `mailto:${siteConfig.email}`,
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    ...(siteConfig.portrait.src
      ? { image: absoluteUrl(siteConfig.portrait.src) }
      : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vadodara",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(includeDetails
      ? {
          description: siteConfig.hero.supportingCopy,
          worksFor: {
            "@type": "Organization",
            name: "FlyRank AI",
          },
          affiliation: {
            "@type": "Organization",
            name: "AP Labz",
            url: "https://aplabz.in",
          },
          alumniOf: {
            "@type": "EducationalOrganization",
            name: profileContent.education.institution,
          },
          knowsAbout: Array.from(
            new Set(profileContent.skills.flatMap((group) => group.items)),
          ),
        }
      : {}),
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getHomeJsonLd(
  projects: ProjectCaseStudy[],
  notes: JournalEntry[],
) {
  const homeUrl = absoluteUrl("/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${homeUrl}#website`,
        url: homeUrl,
        name: `${siteConfig.owner} — ${siteConfig.role}`,
        description: siteConfig.hero.supportingCopy,
        inLanguage: "en-US",
        publisher: { "@id": `${homeUrl}#person` },
      },
      getPersonNode(true),
      {
        "@type": "ProfilePage",
        "@id": `${homeUrl}#profile`,
        url: homeUrl,
        name: `${siteConfig.owner} — ${siteConfig.role}`,
        isPartOf: { "@id": `${homeUrl}#website` },
        mainEntity: { "@id": `${homeUrl}#person` },
      },
      {
        "@type": "ItemList",
        name: "Selected Engineering Projects",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: absoluteUrl(`/work/${project.slug}`),
        })),
      },
      {
        "@type": "ItemList",
        name: "Engineering Notes",
        itemListElement: notes.map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: entry.title,
          url: absoluteUrl(`/journal/${entry.slug}`),
        })),
      },
    ],
  };
}

export function getWorkIndexJsonLd(projects: ProjectCaseStudy[]) {
  const url = absoluteUrl("/work");
  return {
    "@context": "https://schema.org",
    "@graph": [
      getPersonNode(false),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        url,
        name: `Engineering Work — ${siteConfig.owner}`,
        description:
          "Case studies covering RAGOps, CCTV computer vision on GCP, DearAI Backend with Graph RAG, ML_Utils, and AP Labz.",
        isPartOf: { "@id": `${absoluteUrl("/")}#website` },
        author: { "@id": `${absoluteUrl("/")}#person` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            description: project.tagline,
            url: absoluteUrl(`/work/${project.slug}`),
          })),
        },
      },
    ],
  };
}

export function getProjectJsonLd(project: ProjectCaseStudy) {
  const url = absoluteUrl(`/work/${project.slug}`);
  const graph: Array<Record<string, unknown>> = [
    getPersonNode(false),
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
      { name: project.title, path: `/work/${project.slug}` },
    ]),
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      url,
      mainEntityOfPage: url,
      headline: `${project.title} — ${project.tagline}`,
      description: project.summary,
      inLanguage: "en-US",
      author: { "@id": `${absoluteUrl("/")}#person` },
      publisher: { "@id": `${absoluteUrl("/")}#person` },
      keywords: (project.keywords ?? project.focusTags).join(", "),
      about: project.focusTags,
    },
  ];

  if (project.codeLanguage) {
    graph.push({
      "@type": "SoftwareSourceCode",
      "@id": `${url}#code`,
      name: project.title,
      description: project.tagline,
      programmingLanguage: project.codeLanguage,
      url,
      author: { "@id": `${absoluteUrl("/")}#person` },
      ...(project.links.github.href
        ? { codeRepository: project.links.github.href }
        : {}),
      ...(project.license
        ? { license: "https://opensource.org/licenses/MIT" }
        : {}),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function getJournalIndexJsonLd(entries: JournalEntry[]) {
  const url = absoluteUrl("/journal");
  return {
    "@context": "https://schema.org",
    "@graph": [
      getPersonNode(false),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Notes", path: "/journal" },
      ]),
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: `Engineering Notes — ${siteConfig.owner}`,
        description:
          "Technical notes on RAG observability, FastAPI and Go backends, FalkorDB Graph RAG, and computer vision pipelines.",
        inLanguage: "en-US",
        author: { "@id": `${absoluteUrl("/")}#person` },
        blogPost: entries.map((entry) => ({
          "@type": "BlogPosting",
          headline: entry.title,
          description: entry.standfirst,
          url: absoluteUrl(`/journal/${entry.slug}`),
          datePublished: entry.publishedAt,
          dateModified: entry.updatedAt ?? entry.publishedAt,
          author: { "@id": `${absoluteUrl("/")}#person` },
        })),
      },
    ],
  };
}

function countEntryWords(entry: JournalEntry): number {
  const text = entry.sections
    .flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      section.callout?.text ?? "",
    ])
    .join(" ");
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function getJournalPostJsonLd(entry: JournalEntry) {
  const url = absoluteUrl(`/journal/${entry.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      getPersonNode(false),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Notes", path: "/journal" },
        { name: entry.title, path: `/journal/${entry.slug}` },
      ]),
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        url,
        mainEntityOfPage: url,
        headline: entry.title,
        description: entry.standfirst,
        articleSection: entry.category,
        datePublished: entry.publishedAt,
        dateModified: entry.updatedAt ?? entry.publishedAt,
        inLanguage: "en-US",
        wordCount: countEntryWords(entry),
        author: { "@id": `${absoluteUrl("/")}#person` },
        publisher: { "@id": `${absoluteUrl("/")}#person` },
        ...(entry.keywords?.length
          ? { keywords: entry.keywords.join(", ") }
          : {}),
      },
    ],
  };
}

export function getAboutJsonLd() {
  const url = absoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      getPersonNode(true),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: `About ${siteConfig.owner}`,
        description: profileContent.intro.join(" "),
        inLanguage: "en-US",
        mainEntity: { "@id": `${absoluteUrl("/")}#person` },
      },
    ],
  };
}

export function getContactJsonLd() {
  const url = absoluteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      getPersonNode(false),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
      {
        "@type": "ContactPage",
        "@id": `${url}#contact`,
        url,
        name: `Contact ${siteConfig.owner}`,
        description: `Reach ${siteConfig.owner} by email, phone, GitHub, or LinkedIn.`,
        inLanguage: "en-US",
        mainEntity: { "@id": `${absoluteUrl("/")}#person` },
      },
    ],
  };
}
