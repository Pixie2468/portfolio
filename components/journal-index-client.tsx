"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { JournalEntry } from "@/content/journal";
import { JOURNAL_CATEGORY_TONES } from "@/lib/atlas-colors";
import { cn } from "@/lib/cn";
import { ArrowRightIcon } from "./icons";

export function JournalIndexClient({ entries }: { entries: JournalEntry[] }) {
  const [selected, setSelected] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(entries.map((entry) => entry.category)))],
    [entries],
  );

  const visibleEntries =
    selected === "All"
      ? entries
      : entries.filter((entry) => entry.category === selected);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter notes by category"
        className="flex flex-wrap items-center gap-2 border-b border-rule pb-6"
      >
        {categories.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(category)}
              className={cn(
                "border px-3 py-1.5 font-mono text-xs transition-colors duration-150",
                active
                  ? "border-accent bg-accent text-surface"
                  : "border-rule bg-surface text-ink-subtle hover:border-rule-strong hover:text-ink",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-rule border-b border-rule">
        {visibleEntries.map((entry) => {
          const tone = JOURNAL_CATEGORY_TONES[entry.category];
          return (
            <article key={entry.slug} className="group py-9">
              <Link
                href={`/journal/${entry.slug}`}
                className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-subtle tabular-nums md:col-span-3 md:flex-col md:items-start">
                  <span className={cn("font-medium", tone?.inkTextClass ?? "text-accent-ink")}>
                    {entry.index} · {entry.category}
                  </span>
                  <span>
                    <time dateTime={entry.publishedAt}>{entry.displayDate}</time> · {entry.readingTime}
                  </span>
                </div>

                <div className="md:col-span-7">
                  <h2 className="font-heading text-2xl font-semibold leading-snug text-balance text-ink transition-colors duration-150 group-hover:text-accent-ink">
                    {entry.title}
                  </h2>
                  <p className="mt-2 font-serif text-base italic leading-relaxed text-ink-subtle sm:text-lg">
                    {entry.standfirst}
                  </p>
                </div>

                <div className="md:col-span-2 md:justify-self-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-ink">
                    <span>Read note</span>
                    <ArrowRightIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
