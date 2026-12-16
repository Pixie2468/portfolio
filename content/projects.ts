import projectsData from "../data/projects.json";
import type { SystemDomainId } from "./systems-map";

export type ProjectDiagramKind =
  | "ragops"
  | "dearai"
  | "cctv"
  | "ml-utils"
  | "ap-labz"
  | "auto";

export type ProjectPreview =
  | {
      type: "cli";
      title: string;
      subtitle?: string;
      code: string;
    }
  | {
      type: "steps";
      title: string;
      items: string[];
    }
  | {
      type: "nda";
      title: string;
      body: string;
    }
  | {
      type: "bullets";
      title: string;
      items: string[];
    };

export interface ProjectDecision {
  title: string;
  rationale: string;
  tradeoff: string;
}

export interface ProjectLinkItem {
  label: string;
  href: string | null;
  note: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  status: string;
  confidential?: boolean;
  accentTone?: "accent" | "signal" | "ink";
  domains: Array<SystemDomainId | string>;
  focusTags: string[];
  keywords?: string[];
  codeLanguage?: string;
  license?: string;
  diagramKind?: ProjectDiagramKind;
  diagramCaption?: string;
  preview?: ProjectPreview;
  overview: string[];
  problem: {
    statement: string;
    points: string[];
  };
  approach: {
    summary: string;
    layers: Array<{
      label: string;
      detail: string;
    }>;
  };
  decisions: ProjectDecision[];
  challenges: Array<{
    challenge: string;
    handling: string;
  }>;
  results: {
    statusNote: string;
    items: string[];
  };
  improvements: string[];
  links: {
    github: ProjectLinkItem;
    live: ProjectLinkItem;
  };
  hasInteractiveTrace?: boolean;
}

export const projects: ProjectCaseStudy[] = projectsData as ProjectCaseStudy[];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectCaseStudy;
  next: ProjectCaseStudy;
} {
  if (projects.length === 0) {
    throw new Error("At least one project must exist in data/projects.json");
  }
  const index = projects.findIndex((project) => project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
