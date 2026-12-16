import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { WorkArchiveClient } from "@/components/work-archive-client";
import { projects } from "@/content/projects";
import { buildPageMetadata, getWorkIndexJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Work",
  description:
    "Engineering projects by Darsh Ayde: RAGOps observability, CCTV computer vision on GCP, DearAI Backend with Graph RAG on FalkorDB, ML_Utils, and AP Labz.",
  path: "/work",
  keywords: [
    "RAGOps",
    "DearAI Backend",
    "ML_Utils",
    "AP Labz",
    "Computer Vision",
    "FastAPI",
    "PyTorch",
    "FalkorDB",
  ],
});

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
      <JsonLd data={getWorkIndexJsonLd(projects)} />
      <header className="mb-12 border-b border-rule pb-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Work" }]} />
        <p className="mt-6 font-mono text-xs text-accent-ink">PROJECTS</p>
        <h1 className="mt-2 font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
          Selected work.
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
          Open-source tools, backend services, and applied ML builds, covering
          architecture choices, trade-offs, and NDA-safe summaries where needed.
        </p>
      </header>

      <WorkArchiveClient projects={projects} />
    </div>
  );
}
