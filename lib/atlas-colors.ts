import type { SystemDomainId } from "@/content/systems-map";

export interface AtlasTone {
  hex: string;
  inkHex: string;
  washHex: string;
  bgClass: string;
  washClass: string;
  inkTextClass: string;
  borderClass: string;
  dotClass: string;
}

const COBALT_TONE: AtlasTone = {
  hex: "#1A47C4",
  inkHex: "#163B9E",
  washHex: "#E6EEFC",
  bgClass: "bg-accent",
  washClass: "bg-highlight",
  inkTextClass: "text-accent-ink",
  borderClass: "border-accent",
  dotClass: "bg-accent",
};

const VERMILION_TONE: AtlasTone = {
  hex: "#B83518",
  inkHex: "#9E2B12",
  washHex: "#FCEAE5",
  bgClass: "bg-signal",
  washClass: "bg-signal-wash",
  inkTextClass: "text-signal-ink",
  borderClass: "border-signal",
  dotClass: "bg-signal",
};

const INK_TONE: AtlasTone = {
  hex: "#171C19",
  inkHex: "#171C19",
  washHex: "#EFEAE0",
  bgClass: "bg-ink",
  washClass: "bg-surface-muted",
  inkTextClass: "text-ink",
  borderClass: "border-ink",
  dotClass: "bg-ink",
};

export const DOMAIN_TONES: Record<string, AtlasTone> = {
  intelligence: COBALT_TONE,
  systems: COBALT_TONE,
  infrastructure: INK_TONE,
  products: VERMILION_TONE,
};

export function getDomainTone(domain: SystemDomainId | string): AtlasTone {
  return DOMAIN_TONES[domain] ?? COBALT_TONE;
}

export const PROJECT_TONES: Record<string, AtlasTone> = {
  ragops: COBALT_TONE,
  "dearai-backend": COBALT_TONE,
  "cctv-monitoring": VERMILION_TONE,
  "ml-utils": INK_TONE,
  "ap-labz": INK_TONE,
};

export function getProjectTone(
  slug: string,
  accentTone?: "accent" | "signal" | "ink",
): AtlasTone {
  if (accentTone === "signal") {
    return VERMILION_TONE;
  }
  if (accentTone === "ink") {
    return INK_TONE;
  }
  if (accentTone === "accent") {
    return COBALT_TONE;
  }
  return PROJECT_TONES[slug] ?? COBALT_TONE;
}

export const JOURNAL_CATEGORY_TONES: Record<string, AtlasTone> = {
  Observability: COBALT_TONE,
  "AI Systems": COBALT_TONE,
  Infrastructure: INK_TONE,
  Notes: VERMILION_TONE,
};
