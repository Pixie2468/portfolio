import journalData from "../data/journal.json";

export interface JournalSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    text: string;
  };
  bullets?: string[];
  codeBlock?: {
    label: string;
    code: string;
  };
}

export interface JournalEntry {
  slug: string;
  index: string;
  title: string;
  category: string;
  publishedAt: string;
  updatedAt?: string;
  displayDate: string;
  readingTime: string;
  standfirst: string;
  keywords?: string[];
  relatedProjectSlug?: string;
  sections: JournalSection[];
}

export const journalEntries: JournalEntry[] = journalData as JournalEntry[];

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return journalEntries.find((entry) => entry.slug === slug);
}

export function getAdjacentJournalEntries(slug: string): {
  previous: JournalEntry | null;
  next: JournalEntry | null;
} {
  const index = journalEntries.findIndex((entry) => entry.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? journalEntries[index - 1] : null,
    next: index < journalEntries.length - 1 ? journalEntries[index + 1] : null,
  };
}
