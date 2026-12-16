import type { Metadata } from "next";
import { WorkArchiveClient } from "@/components/work-archive-client";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Engineering case studies across RAG observability, applied AI infrastructure, anonymized computer vision work, and product engineering.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
      <header className="mb-12 border-b border-rule pb-8">
        <p className="font-mono text-xs text-accent-ink">ARCHIVE · CASE FILES</p>
        <h1 className="mt-3 font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
          Selected engineering work.
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
          Detailed engineering briefs documenting architecture choices, trade-offs,
          and constraints. Projects with NDA restrictions remain strictly
          high-level and anonymized.
        </p>
      </header>

      <WorkArchiveClient projects={projects} />
    </div>
  );
}
