import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import {
  getAdjacentJournalEntries,
  getJournalEntryBySlug,
  journalEntries,
} from "@/content/journal";
import { getProjectBySlug } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { DOMAIN_TONES, JOURNAL_CATEGORY_TONES } from "@/lib/atlas-colors";
import { cn } from "@/lib/cn";
import { buildPageMetadata, getJournalPostJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return journalEntries.map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    return buildPageMetadata({
      title: "Note Not Found",
      description: "The requested engineering note could not be found.",
      path: `/journal/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: entry.title,
    description: entry.standfirst,
    path: `/journal/${entry.slug}`,
    type: "article",
    publishedTime: entry.publishedAt,
    modifiedTime: entry.updatedAt ?? entry.publishedAt,
    section: entry.category,
    tags: entry.keywords,
    keywords: entry.keywords,
    hasSegmentOgImage: true,
  });
}

async function JournalArticleContent({
  params,
}: Pick<PageProps<"/journal/[slug]">, "params">) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const { previous, next } = getAdjacentJournalEntries(entry.slug);
  const relatedProject = entry.relatedProjectSlug
    ? getProjectBySlug(entry.relatedProjectSlug)
    : undefined;
  const tone = JOURNAL_CATEGORY_TONES[entry.category] ?? DOMAIN_TONES.intelligence;

  return (
    <article className="pb-20">
      <JsonLd data={getJournalPostJsonLd(entry)} />
      <header className={cn("border-b border-rule", tone.washClass)}>
        <div className={cn("h-1 w-full", tone.bgClass)} aria-hidden="true" />
        <div className="mx-auto max-w-4xl px-5 pt-10 pb-12 sm:px-8 md:pt-14 md:pb-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Notes", href: "/journal" },
                { label: entry.category },
              ]}
            />
            <span className="font-mono text-xs text-ink-subtle tabular-nums">
              NOTE {entry.index} ·{" "}
              <time dateTime={entry.publishedAt}>{entry.displayDate}</time> ·{" "}
              {entry.readingTime}
            </span>
          </div>

          <p className="font-mono text-xs text-accent-ink">{entry.category}</p>
          <h1 className="mt-3 font-heading text-3xl font-medium leading-[1.12] text-balance text-ink sm:text-4xl lg:text-5xl">
            {entry.title}
          </h1>
          <p className="mt-5 max-w-[60ch] font-serif text-lg italic leading-relaxed text-pretty text-ink-subtle sm:text-xl">
            {entry.standfirst}
          </p>
          <p className="mt-4 font-mono text-xs text-ink-subtle">
            By{" "}
            <Link href="/about" className="text-ink underline underline-offset-4 hover:text-accent-ink">
              {siteConfig.owner}
            </Link>
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 pt-12 sm:px-8 md:pt-16">
        <div className="space-y-12">
          {entry.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-heading text-2xl font-medium text-ink">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[65ch] text-base leading-relaxed text-pretty text-ink"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.bullets ? (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex max-w-[65ch] items-start gap-3 text-base leading-relaxed text-ink-subtle"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 bg-accent"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.codeBlock ? (
                <div className="my-6 max-w-[65ch] border border-rule bg-surface">
                  <div className="border-b border-rule bg-surface-muted/60 px-4 py-2 font-mono text-xs text-ink-subtle">
                    {section.codeBlock.label}
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink">
                    <code>{section.codeBlock.code}</code>
                  </pre>
                </div>
              ) : null}

              {section.callout ? (
                <aside className="max-w-[65ch] border-l-2 border-accent bg-surface px-5 py-4">
                  <p className="font-mono text-xs text-accent-ink">
                    {section.callout.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-pretty text-ink sm:text-base">
                    {section.callout.text}
                  </p>
                </aside>
              ) : null}
            </section>
          ))}
        </div>

        {relatedProject ? (
          <div className="mt-14 border border-rule bg-surface p-6">
            <p className="font-mono text-xs text-accent-ink">
              RELATED PROJECT
            </p>
            <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-heading text-xl font-medium text-ink">
                  {relatedProject.index} · {relatedProject.title}
                </h3>
                <p className="mt-1 text-sm text-ink-subtle">
                  {relatedProject.tagline}
                </p>
              </div>
              <Link
                href={`/work/${relatedProject.slug}`}
                className="group inline-flex shrink-0 items-center gap-1.5 border border-rule-strong bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent"
              >
                <span>Open project</span>
                <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        ) : null}

        <nav
          aria-label="Adjacent notes"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-rule pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/journal/${previous.slug}`}
              className="group border border-rule bg-surface p-5 transition-colors duration-150 hover:border-accent"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
                <ArrowLeftIcon className="size-3.5" />
                <span>Previous note</span>
              </span>
              <p className="mt-2 font-heading text-base font-medium text-ink">
                {previous.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/journal/${next.slug}`}
              className="group border border-rule bg-surface p-5 text-left transition-colors duration-150 hover:border-accent sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
                <span>Next note</span>
                <ArrowRightIcon className="size-3.5" />
              </span>
              <p className="mt-2 font-heading text-base font-medium text-ink">
                {next.title}
              </p>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}

function JournalArticleFallback() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <div className="h-4 w-36 animate-pulse bg-surface-muted" />
      <div className="mt-6 h-10 max-w-2xl animate-pulse bg-surface-muted" />
      <div className="mt-4 h-5 max-w-xl animate-pulse bg-surface-muted" />
      <div className="mt-12 space-y-4">
        <div className="h-4 w-full animate-pulse bg-surface-muted" />
        <div className="h-4 w-11/12 animate-pulse bg-surface-muted" />
        <div className="h-4 w-10/12 animate-pulse bg-surface-muted" />
      </div>
    </div>
  );
}

export default function JournalArticlePage(
  props: PageProps<"/journal/[slug]">,
) {
  return (
    <Suspense fallback={<JournalArticleFallback />}>
      <JournalArticleContent params={props.params} />
    </Suspense>
  );
}
