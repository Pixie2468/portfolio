"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProjectCaseStudy } from "@/content/projects";
import type { SystemDomainId } from "@/content/systems-map";
import { DOMAIN_TONES, getProjectTone } from "@/lib/atlas-colors";
import { cn } from "@/lib/cn";
import { ArchitectureDiagram } from "./architecture-diagram";
import { ArrowRightIcon, LockIcon } from "./icons";

const DOMAIN_FILTERS: Array<{ id: "all" | SystemDomainId; label: string }> = [
  { id: "all", label: "All domains" },
  { id: "intelligence", label: "Intelligence" },
  { id: "systems", label: "Systems" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "products", label: "Products" },
];

export function WorkArchiveClient({
  projects,
}: {
  projects: ProjectCaseStudy[];
}) {
  const [filter, setFilter] = useState<"all" | SystemDomainId>("all");

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.domains.includes(filter));

  return (
    <div>
      <div
        role="group"
        aria-label="Filter case studies by engineering domain"
        className="flex flex-wrap items-center gap-2 border-b border-rule pb-6"
      >
        {DOMAIN_FILTERS.map((item) => {
          const active = filter === item.id;
          const tone = item.id === "all" ? null : DOMAIN_TONES[item.id];
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={cn(
                "inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs transition-colors duration-150",
                active
                  ? tone
                    ? `${tone.bgClass} border-ink text-surface`
                    : "border-ink bg-ink text-surface"
                  : "border-rule bg-surface text-ink-subtle hover:border-rule-strong hover:text-ink",
              )}
            >
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-14">
        {visibleProjects.map((project) => {
          const tone = getProjectTone(project.slug);
          return (
            <article
              key={project.slug}
              className={cn(
                "grid grid-cols-1 gap-8 border-b border-l-2 border-rule pb-14 pl-5 lg:grid-cols-12 lg:items-start lg:pl-7",
                tone.borderClass,
              )}
            >
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-subtle tabular-nums">
                  <span className={cn("font-medium", tone.inkTextClass)}>
                    CASE {project.index}
                  </span>
                  <span>/</span>
                  <span>{project.category}</span>
                  {project.confidential ? (
                    <span className="inline-flex items-center gap-1 border border-signal/35 bg-signal-wash px-2 py-0.5 text-signal-ink">
                      <LockIcon className="size-3" />
                      <span>NDA</span>
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-4 font-heading text-3xl font-semibold text-ink">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors duration-150 hover:text-accent-ink"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-2 font-serif text-base italic leading-relaxed text-ink">
                  {project.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-pretty text-ink-subtle">
                  {project.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-flex items-center gap-2 bg-accent px-4 py-2.5 text-sm font-medium text-surface transition-colors duration-150 hover:bg-accent-ink"
                  >
                    <span>Open case study</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                  {project.hasInteractiveTrace ? (
                    <Link
                      href={`/work/${project.slug}#interactive-trace`}
                      className="font-mono text-xs text-signal-ink underline underline-offset-4 hover:text-ink"
                    >
                      Jump to trace demo
                    </Link>
                  ) : null}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ArchitectureDiagram
                  kind={project.diagramKind}
                  caption={project.diagramCaption}
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
