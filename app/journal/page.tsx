import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JournalIndexClient } from "@/components/journal-index-client";
import { JsonLd } from "@/components/json-ld";
import { journalEntries } from "@/content/journal";
import { buildPageMetadata, getJournalIndexJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Notes",
  description:
    "Engineering notes by Darsh Ayde on RAG observability, FastAPI and Go backends, FalkorDB Graph RAG, CLI design, and NDA-safe computer vision work.",
  path: "/journal",
  keywords: [
    "RAG observability",
    "Graph RAG",
    "FalkorDB",
    "FastAPI",
    "Go backend",
    "LLM tracing",
    "computer vision",
  ],
});

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
      <JsonLd data={getJournalIndexJsonLd(journalEntries)} />
      <header className="mb-10 border-b border-rule pb-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Notes" }]} />
        <p className="mt-6 font-mono text-xs text-accent-ink">WRITING</p>
        <h1 className="mt-2 font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
          Engineering notes.
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
          Short write-ups on debugging RAG pipelines, FastAPI and Go backends,
          Graph RAG with FalkorDB, and real-time computer vision.
        </p>
      </header>

      <JournalIndexClient entries={journalEntries} />
    </div>
  );
}
