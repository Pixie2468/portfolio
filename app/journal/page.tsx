import type { Metadata } from "next";
import { JournalIndexClient } from "@/components/journal-index-client";
import { journalEntries } from "@/content/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Engineering journal notes and essays on RAG observability, reliable backend systems, developer tools, and building under NDA constraints.",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
      <header className="mb-10 border-b border-rule pb-8">
        <p className="font-mono text-xs text-accent-ink">PUBLICATION · NOTES</p>
        <h1 className="mt-3 font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
          Engineering journal.
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
          Concise technical notes, architectural observations, and trade-offs
          recorded while exploring intelligent systems and backend infrastructure.
        </p>
      </header>

      <JournalIndexClient entries={journalEntries} />
    </div>
  );
}
