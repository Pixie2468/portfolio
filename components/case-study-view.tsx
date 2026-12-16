import Link from "next/link";
import {
  getAdjacentProjects,
  type ProjectCaseStudy,
} from "@/content/projects";
import { getProjectTone } from "@/lib/atlas-colors";
import { cn } from "@/lib/cn";
import { ArchitectureDiagram } from "./architecture-diagram";
import { Breadcrumbs } from "./breadcrumbs";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  LockIcon,
} from "./icons";
import { SystemTrace } from "./system-trace";

const TOC_ITEMS = [
  { id: "overview", code: "01", label: "Overview" },
  { id: "problem", code: "02", label: "Problem" },
  { id: "approach", code: "03", label: "Architecture" },
  { id: "architecture", code: "04", label: "Diagram" },
  { id: "decisions", code: "05", label: "Decisions" },
  { id: "challenges", code: "06", label: "Trade-offs" },
  { id: "results", code: "07", label: "Outcome" },
  { id: "improvements", code: "08", label: "Next steps" },
  { id: "links", code: "09", label: "Links" },
] as const;

export function CaseStudyView({ project }: { project: ProjectCaseStudy }) {
  const { previous, next } = getAdjacentProjects(project.slug);
  const tone = getProjectTone(project.slug, project.accentTone);

  return (
    <article className="pb-20">
      {/* Color-coded header masthead */}
      <header className={cn("border-b border-rule", tone.washClass)}>
        <div className={cn("h-1 w-full", tone.bgClass)} aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 md:pt-14 md:pb-16 lg:px-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Work", href: "/work" },
                { label: project.title },
              ]}
            />
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-subtle tabular-nums">
              <span className="text-accent-ink">PROJECT {project.index}</span>
              <span>/</span>
              <span>{project.status}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className={cn("font-semibold", tone.inkTextClass)}>{project.category}</span>
                {project.confidential ? (
                  <span className="inline-flex items-center gap-1.5 border border-signal/40 bg-signal-wash px-2 py-0.5 text-signal-ink">
                    <LockIcon className="size-3" />
                    <span>NDA</span>
                  </span>
                ) : null}
              </div>
              <h1 className="mt-4 font-heading text-4xl font-medium leading-[1.08] text-balance text-ink sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-[60ch] font-serif text-lg italic leading-relaxed text-pretty text-ink-subtle sm:text-xl">
                {project.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-6">
              <p className="font-mono text-xs text-ink-subtle">STACK &amp; FOCUS</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink">
                {project.focusTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      {/* Main editorial body with sticky TOC rail */}
      <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 md:pt-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Desktop sticky section rail */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Project sections"
              className="sticky top-24 border-l border-rule pl-4"
            >
              <p className="mb-3 font-mono text-xs text-ink-subtle">
                SECTIONS
              </p>
              <ol className="space-y-2 text-xs">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center gap-2.5 text-ink-subtle transition-colors duration-150 hover:text-ink"
                    >
                      <span className="font-mono text-accent-ink tabular-nums">
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Content column */}
          <div className="space-y-16 lg:col-span-9">
            {project.confidential ? (
              <div className="border border-rule-strong bg-surface-muted p-5 text-sm leading-relaxed text-ink">
                <p className="flex items-center gap-2 font-mono text-xs text-accent-ink">
                  <LockIcon className="size-3.5" />
                  <span>NDA SUMMARY</span>
                </p>
                <p className="mt-2 text-pretty text-ink-subtle">
                  This work was delivered under a client non-disclosure agreement.
                  Client identity, camera locations, datasets, model weights, and
                  internal schemas are omitted.
                </p>
              </div>
            ) : null}

            {/* 01 Overview */}
            <section id="overview" className="scroll-mt-24 space-y-4">
              <p className="font-mono text-xs text-accent-ink tabular-nums">
                01 / OVERVIEW
              </p>
              <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                Overview
              </h2>
              <div className="space-y-4">
                {project.overview.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[65ch] text-base leading-relaxed text-pretty text-ink"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* 02 Problem */}
            <section
              id="problem"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-4"
            >
              <p className="font-mono text-xs text-accent-ink tabular-nums">
                02 / PROBLEM
              </p>
              <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                What it solves
              </h2>
              <p className="max-w-[65ch] text-base leading-relaxed text-pretty text-ink sm:text-lg">
                {project.problem.statement}
              </p>
              <ul className="space-y-2.5 pt-2">
                {project.problem.points.map((point) => (
                  <li
                    key={point}
                    className="flex max-w-[65ch] items-start gap-3 text-sm leading-relaxed text-ink-subtle sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 bg-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 03 Technical Approach */}
            <section
              id="approach"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-6"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs text-accent-ink tabular-nums">
                  03 / ARCHITECTURE
                </p>
                <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                  How it&apos;s structured
                </h2>
                <p className="max-w-[65ch] text-base leading-relaxed text-pretty text-ink-subtle">
                  {project.approach.summary}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.approach.layers.map((layer, index) => (
                  <div
                    key={layer.label}
                    className="border border-rule bg-surface p-5"
                  >
                    <p className="font-mono text-xs text-accent-ink tabular-nums">
                      LAYER {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-medium text-ink">
                      {layer.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-subtle">
                      {layer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 Architecture Illustration */}
            <section
              id="architecture"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-5"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs text-accent-ink tabular-nums">
                  04 / SYSTEM DIAGRAM
                </p>
                <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                  Data &amp; control flow
                </h2>
              </div>
              <ArchitectureDiagram
                kind={project.diagramKind ?? "auto"}
                layers={project.approach.layers}
                caption={project.diagramCaption}
              />
            </section>

            {/* Optional interactive walkthrough for RAGOps */}
            {project.hasInteractiveTrace ? (
              <section
                id="interactive-trace"
                className="scroll-mt-24 border-t border-rule pt-12 space-y-5"
              >
                <div className="space-y-2">
                  <p className="font-mono text-xs text-accent-ink">
                    INTERACTIVE TRACE
                  </p>
                  <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                    Trace a request through the pipeline
                  </h2>
                  <p className="max-w-[65ch] text-sm leading-relaxed text-ink-subtle sm:text-base">
                    Step through the spans to see what RAGOps logs and how
                    chunking or coverage bugs get flagged.
                  </p>
                </div>
                <SystemTrace embedded />
              </section>
            ) : null}

            {/* 05 Engineering Decisions */}
            <section
              id="decisions"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-5"
            >
              <p className="font-mono text-xs text-accent-ink tabular-nums">
                05 / DECISIONS
              </p>
              <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                Key design choices
              </h2>
              <div className="divide-y divide-rule border-t border-b border-rule">
                {project.decisions.map((decision, index) => (
                  <div key={decision.title} className="py-6 space-y-2.5">
                    <p className="font-mono text-xs text-ink-subtle tabular-nums">
                      DECISION {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-heading text-lg font-medium text-ink sm:text-xl">
                      {decision.title}
                    </h3>
                    <p className="max-w-[65ch] text-sm leading-relaxed text-pretty text-ink sm:text-base">
                      {decision.rationale}
                    </p>
                    <p className="max-w-[65ch] border-l-2 border-rule-strong pl-4 text-sm leading-relaxed text-pretty text-ink-subtle">
                      <span className="font-mono text-xs text-ink">
                        Trade-off:{" "}
                      </span>
                      {decision.tradeoff}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 06 Challenges & Trade-offs */}
            <section
              id="challenges"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-5"
            >
              <p className="font-mono text-xs text-accent-ink tabular-nums">
                06 / TRADE-OFFS
              </p>
              <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                Hard parts &amp; fixes
              </h2>
              <div className="space-y-4">
                {project.challenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="border border-rule bg-surface p-5"
                  >
                    <h3 className="font-heading text-base font-medium text-ink">
                      {item.challenge}
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-pretty text-ink-subtle">
                      {item.handling}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 07 Results */}
            <section
              id="results"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-4"
            >
              <p className="font-mono text-xs text-accent-ink tabular-nums">
                07 / OUTCOME
              </p>
              <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                What shipped
              </h2>
              <p className="max-w-[65ch] border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-subtle">
                {project.results.statusNote}
              </p>
              <ul className="space-y-2.5 pt-2">
                {project.results.items.map((item) => (
                  <li
                    key={item}
                    className="flex max-w-[65ch] items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 08 Improvements */}
            <section
              id="improvements"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-4"
            >
              <p className="font-mono text-xs text-accent-ink tabular-nums">
                08 / NEXT STEPS
              </p>
              <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                What I&apos;d improve next
              </h2>
              <ol className="divide-y divide-rule border-t border-b border-rule">
                {project.improvements.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 py-3.5 text-sm leading-relaxed text-ink-subtle sm:text-base"
                  >
                    <span className="font-mono text-xs text-accent-ink tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 09 Links */}
            <section
              id="links"
              className="scroll-mt-24 border-t border-rule pt-12 space-y-4"
            >
              <p className="font-mono text-xs text-accent-ink tabular-nums">
                09 / LINKS
              </p>
              <h2 className="font-heading text-2xl font-medium text-ink sm:text-3xl">
                Project links
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[project.links.github, project.links.live].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col justify-between border border-rule bg-surface p-5"
                  >
                    <div>
                      <p className="font-medium text-ink">{item.label}</p>
                      <p className="mt-1 font-mono text-xs text-ink-subtle">
                        {item.note}
                      </p>
                    </div>
                    {item.href ? (
                      item.href.startsWith("http") ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-ink underline underline-offset-4 hover:text-ink"
                        >
                          <span>Open link</span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-ink underline underline-offset-4 hover:text-ink"
                        >
                          <span>Open</span>
                          <ArrowRightIcon className="size-3.5" />
                        </Link>
                      )
                    ) : (
                      <span className="mt-4 font-mono text-xs text-ink-subtle">
                        Not public
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Previous / Next Case Study */}
        <nav
          aria-label="Adjacent projects"
          className="mt-20 grid grid-cols-1 gap-4 border-t border-rule pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/work/${previous.slug}`}
            className="group border border-rule bg-surface p-5 transition-colors duration-150 hover:border-accent"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
              <ArrowLeftIcon className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>Previous project</span>
            </span>
            <p className="mt-2 font-heading text-lg font-medium text-ink">
              {previous.index} · {previous.title}
            </p>
          </Link>

          <Link
            href={`/work/${next.slug}`}
            className="group border border-rule bg-surface p-5 text-left transition-colors duration-150 hover:border-accent sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
              <span>Next project</span>
              <ArrowRightIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
            <p className="mt-2 font-heading text-lg font-medium text-ink">
              {next.index} · {next.title}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
