import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { ArrowRightIcon, LockIcon, TerminalIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { SystemTrace } from "@/components/system-trace";
import { journalEntries } from "@/content/journal";
import { profileContent } from "@/content/profile";
import { projects, type ProjectCaseStudy } from "@/content/projects";
import { traceScenarios } from "@/content/rag-trace";
import { siteConfig } from "@/content/site";
import { getProjectTone } from "@/lib/atlas-colors";
import { cn } from "@/lib/cn";
import { buildPageMetadata, getHomeJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.owner} — ${siteConfig.role}`,
  description:
    "Portfolio of Darsh Ayde: backend services in Python and Go, PyTorch computer vision, RAGOps observability, Graph RAG on FalkorDB, and GCP data pipelines.",
  path: "/",
  hasSegmentOgImage: true,
});

function ProjectPreviewCard({ project }: { project: ProjectCaseStudy }) {
  const preview = project.preview;

  if (!preview) {
    return (
      <div className="border border-rule bg-canvas p-5">
        <p className="font-mono text-xs text-ink-subtle">STACK</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.focusTags.map((tag) => (
            <li
              key={tag}
              className="border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-ink"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (preview.type === "cli") {
    return (
      <div className="border border-ink/80 bg-terminal text-canvas">
        <div className="flex items-center justify-between border-b border-surface/15 px-3.5 py-2 font-mono text-xs">
          <span className="inline-flex items-center gap-2 text-[#A9C4FA]">
            <TerminalIcon className="size-3.5" />
            <span>{preview.title}</span>
          </span>
          {preview.subtitle ? (
            <span className="text-canvas/60">{preview.subtitle}</span>
          ) : null}
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-canvas">
          <code>{preview.code}</code>
        </pre>
      </div>
    );
  }

  if (preview.type === "steps") {
    return (
      <div className="border border-rule bg-canvas p-5">
        <p className="font-mono text-xs text-ink-subtle">{preview.title}</p>
        <ol className="mt-3 space-y-2 text-sm text-ink">
          {preview.items.map((step, idx) => (
            <li key={step} className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-accent-ink tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (preview.type === "nda") {
    return (
      <div className="redact-hatch border border-signal/35 p-5">
        <p className="flex items-center gap-2 font-mono text-xs font-medium text-signal-ink">
          <LockIcon className="size-3.5" />
          <span>{preview.title}</span>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink">{preview.body}</p>
      </div>
    );
  }

  return (
    <div className="border border-rule bg-canvas p-5">
      <p className="font-mono text-xs text-ink-subtle">{preview.title}</p>
      <ul className="mt-3 space-y-2 text-sm text-ink-subtle">
        {preview.items.map((item) => (
          <li key={item}>· {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      <JsonLd data={getHomeJsonLd(projects, journalEntries)} />

      {/* 1. Intro + Portrait */}
      <section className="border-b border-rule bg-canvas">
        <div className="mx-auto max-w-5xl px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium text-accent-ink">
                {siteConfig.hero.indexLabel}
              </p>
              <p className="mt-3 font-serif text-xl italic text-ink sm:text-2xl">
                Hi, I&apos;m {siteConfig.owner.split(" ")[0]}.
              </p>
              <h1 className="mt-2 max-w-[18ch] font-heading text-4xl font-semibold leading-[1.07] text-balance text-ink sm:text-5xl">
                {siteConfig.hero.headline}
              </h1>
              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
                {siteConfig.hero.supportingCopy}
              </p>

              <ul
                aria-label="Core stack"
                className="mt-6 flex flex-wrap gap-2"
              >
                {siteConfig.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="border border-rule-strong bg-surface px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#work"
                  className="group inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-surface transition-colors duration-150 hover:bg-accent-ink"
                >
                  <span>See projects</span>
                  <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
                {siteConfig.links.resume ? (
                  <a
                    href={siteConfig.links.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center border border-rule-strong bg-surface px-5 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent-ink"
                  >
                    Resume
                  </a>
                ) : null}
                {siteConfig.links.github ? (
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-2 text-sm text-ink-subtle underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                  >
                    GitHub
                  </a>
                ) : null}
                {siteConfig.links.linkedin ? (
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-2 text-sm text-ink-subtle underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                  >
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </div>

            {/* Hero Portrait */}
            <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <figure className="border border-rule bg-surface p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-surface-muted/60">
                  {siteConfig.portrait.src ? (
                    <Image
                      src={siteConfig.portrait.src}
                      alt={siteConfig.portrait.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, 92vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="blueprint-grid flex h-full w-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between font-mono text-xs text-ink-subtle">
                        <span>PORTRAIT</span>
                        <span className="text-accent-ink">4 : 5</span>
                      </div>
                      <div className="space-y-2 border-y border-rule py-5 text-center">
                        <p className="font-serif text-2xl italic text-ink">
                          {siteConfig.owner}
                        </p>
                        <p className="font-mono text-xs text-accent-ink">
                          {siteConfig.role}
                        </p>
                      </div>
                      <p className="font-mono text-xs leading-relaxed text-ink-subtle">
                        Add portrait path in <code className="text-ink">data/site.json</code>.
                      </p>
                    </div>
                  )}
                </div>
                <figcaption className="mt-2.5 font-mono text-xs text-ink-subtle">
                  {siteConfig.portrait.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Projects */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="border-b border-rule bg-surface py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex flex-col gap-3 border-b border-rule pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-accent-ink">PROJECTS</p>
              <h2
                id="work-heading"
                className="mt-1.5 font-heading text-3xl font-semibold text-ink sm:text-4xl"
              >
                Selected work
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
            >
              <span>All projects</span>
              <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="divide-y divide-rule">
            {projects.map((project) => {
              const tone = getProjectTone(project.slug, project.accentTone);
              return (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums">
                      <span className={tone.inkTextClass}>
                        {project.index} · {project.category}
                      </span>
                      {project.confidential ? (
                        <span className="inline-flex items-center gap-1 border border-signal/35 bg-signal-wash px-2 py-0.5 text-signal-ink">
                          <LockIcon className="size-3" />
                          <span>NDA</span>
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors duration-150 hover:text-accent-ink"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-pretty text-ink-subtle">
                      {project.tagline} {project.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/work/${project.slug}`}
                        className={cn(
                          "group inline-flex items-center gap-1.5 text-sm font-medium hover:text-ink",
                          tone.inkTextClass,
                        )}
                      >
                        <span>
                          {project.confidential
                            ? "Read summary"
                            : "Read write-up"}
                        </span>
                        <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </Link>
                      {project.hasInteractiveTrace ? (
                        <a
                          href="#trace-a-system"
                          className="font-mono text-xs text-signal-ink underline underline-offset-4 hover:text-ink"
                        >
                          Try interactive trace ↓
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <ProjectPreviewCard project={project} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive RAG Demo */}
      {traceScenarios.length > 0 ? (
        <section
          id="trace-a-system"
          aria-labelledby="trace-demo-heading"
          className="border-b border-rule bg-canvas py-16 md:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="font-mono text-xs text-signal-ink">
                RAGOPS · TRACE WALKTHROUGH
              </p>
              <h2
                id="trace-demo-heading"
                className="mt-1.5 font-heading text-3xl font-semibold text-ink sm:text-4xl"
              >
                Inspect a RAG request step by step
              </h2>
              <p className="mt-3 text-base leading-relaxed text-pretty text-ink-subtle">
                Switch between a passing run, a chunking bug that still returns
                200 OK, and an abstention when docs are missing.
              </p>
            </div>
            <SystemTrace embedded />
          </div>
        </section>
      ) : null}

      {/* 4. Notes + Background */}
      <section
        id="notes"
        aria-labelledby="notes-heading"
        className="border-b border-rule bg-surface py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between border-b border-rule pb-4">
                <div>
                  <p className="font-mono text-xs text-accent-ink">WRITING</p>
                  <h2
                    id="notes-heading"
                    className="mt-1 font-heading text-2xl font-semibold text-ink sm:text-3xl"
                  >
                    Engineering notes
                  </h2>
                </div>
                <Link
                  href="/journal"
                  className="text-sm text-ink-subtle underline underline-offset-4 hover:text-accent-ink"
                >
                  All notes
                </Link>
              </div>

              <ul className="divide-y divide-rule border-b border-rule">
                {journalEntries.map((entry) => (
                  <li key={entry.slug} className="py-5">
                    <Link href={`/journal/${entry.slug}`} className="group block">
                      <p className="font-mono text-xs text-ink-subtle tabular-nums">
                        <time dateTime={entry.publishedAt}>
                          {entry.displayDate}
                        </time>{" "}
                        · {entry.readingTime}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-medium text-ink transition-colors duration-150 group-hover:text-accent-ink">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-subtle">
                        {entry.standfirst}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-accent-ink">ABOUT</p>
                <h2 className="mt-1 font-heading text-2xl font-semibold text-ink">
                  Background
                </h2>
                {profileContent.intro.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-relaxed text-pretty text-ink-subtle sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                <Link
                  href="/about"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-ink"
                >
                  <span>Experience, stack &amp; education</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>

              <div className="border-t border-rule pt-6">
                <p className="font-mono text-xs text-ink-subtle">
                  CURRENTLY WORKING ON
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-ink">
                  {profileContent.currentlyExploring.slice(0, 4).map((item) => (
                    <li key={item.topic} className="border-l-2 border-accent pl-3">
                      <span className="font-medium">{item.topic}</span>
                      <span className="block text-xs text-ink-subtle">
                        {item.area}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact */}
      <ContactSection />
    </div>
  );
}
