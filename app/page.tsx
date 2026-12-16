import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { ArrowRightIcon, LockIcon, TerminalIcon } from "@/components/icons";
import { SystemTrace } from "@/components/system-trace";
import { journalEntries } from "@/content/journal";
import { profileContent } from "@/content/profile";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export default function HomePage() {
  const [ragops, nourisher, cctv, apLabz] = projects;

  return (
    <div>
      {/* 1. Plain, clear introduction */}
      <section className="border-b border-rule bg-canvas">
        <div className="mx-auto max-w-5xl px-5 pt-16 pb-16 sm:px-8 md:pt-24 md:pb-20">
          <p className="font-serif text-xl italic text-accent-ink sm:text-2xl">
            Hi, I&apos;m {siteConfig.owner.split(" ")[0]}.
          </p>
          <h1 className="mt-3 max-w-[19ch] font-heading text-4xl font-semibold leading-[1.08] text-balance text-ink sm:text-5xl lg:text-[3.4rem]">
            {siteConfig.hero.headline}
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
            {siteConfig.hero.supportingCopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/#work"
              className="group inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-surface transition-colors duration-150 hover:bg-accent-ink"
            >
              <span>See projects</span>
              <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex h-11 items-center border border-rule-strong bg-surface px-5 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent-ink"
            >
              Email me
            </a>
            <Link
              href="/about"
              className="px-2 py-2 text-sm text-ink-subtle underline underline-offset-4 transition-colors duration-150 hover:text-ink"
            >
              More about me
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Projects — plain explanations + concrete artifacts */}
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
                Things I&apos;ve built
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
            >
              <span>All case studies</span>
              <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="divide-y divide-rule">
            {/* 01 RAGOps */}
            <article className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-accent-ink tabular-nums">
                  {ragops.index} · {ragops.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                  <Link
                    href={`/work/${ragops.slug}`}
                    className="transition-colors duration-150 hover:text-accent-ink"
                  >
                    {ragops.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-pretty text-ink-subtle">
                  {ragops.tagline} {ragops.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/work/${ragops.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-ink"
                  >
                    <span>Read case study</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="#trace-a-system"
                    className="font-mono text-xs text-signal-ink underline underline-offset-4 hover:text-ink"
                  >
                    Try interactive demo ↓
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="border border-ink/80 bg-terminal text-canvas">
                  <div className="flex items-center justify-between border-b border-surface/15 px-3.5 py-2 font-mono text-xs">
                    <span className="inline-flex items-center gap-2 text-[#A9C4FA]">
                      <TerminalIcon className="size-3.5" />
                      <span>ragops cli (sample output)</span>
                    </span>
                    <span className="text-canvas/60">trace debug</span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-canvas">
                    <code>{`$ ragops inspect demo-trc-07e9d --evals
01.query      19ms   OK    normalized=true
02.retrieve  149ms   WARN  score=0.78 clipped_chunk=#12
03.context    28ms   WARN  missing_neighbor=#13
04.generate  816ms   FAIL  wrong scope in answer
05.evaluate  210ms   FAIL  scope_mismatch(staging)`}</code>
                  </pre>
                </div>
              </div>
            </article>

            {/* 02 NourisHer */}
            <article className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-accent-ink tabular-nums">
                  {nourisher.index} · {nourisher.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                  <Link
                    href={`/work/${nourisher.slug}`}
                    className="transition-colors duration-150 hover:text-accent-ink"
                  >
                    {nourisher.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-pretty text-ink-subtle">
                  {nourisher.tagline} {nourisher.summary}
                </p>
                <div className="mt-6">
                  <Link
                    href={`/work/${nourisher.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-ink"
                  >
                    <span>Read case study</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="border border-rule bg-canvas p-5">
                  <p className="font-mono text-xs text-ink-subtle">
                    HOW REQUESTS ARE HANDLED
                  </p>
                  <ol className="mt-3 space-y-2 text-sm text-ink">
                    <li className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-accent-ink">01</span>
                      <span>Validate user input and rules on the backend</span>
                    </li>
                    <li className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-accent-ink">02</span>
                      <span>Look up relevant curated source passages (RAG)</span>
                    </li>
                    <li className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-accent-ink">03</span>
                      <span>Fall back safely when source evidence is thin</span>
                    </li>
                    <li className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-accent-ink">04</span>
                      <span>Generate a grounded response within cloud budgets</span>
                    </li>
                  </ol>
                </div>
              </div>
            </article>

            {/* 03 CCTV Monitoring System (NDA) */}
            <article className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums">
                  <span className="text-signal-ink">
                    {cctv.index} · {cctv.category}
                  </span>
                  <span className="inline-flex items-center gap-1 border border-signal/35 bg-signal-wash px-2 py-0.5 text-signal-ink">
                    <LockIcon className="size-3" />
                    <span>NDA</span>
                  </span>
                </div>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                  <Link
                    href={`/work/${cctv.slug}`}
                    className="transition-colors duration-150 hover:text-accent-ink"
                  >
                    {cctv.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-pretty text-ink-subtle">
                  {cctv.tagline} {cctv.summary}
                </p>
                <div className="mt-6">
                  <Link
                    href={`/work/${cctv.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-signal-ink hover:text-ink"
                  >
                    <span>Read high-level summary</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="redact-hatch border border-signal/35 p-5">
                  <p className="flex items-center gap-2 font-mono text-xs font-medium text-signal-ink">
                    <LockIcon className="size-3.5" />
                    <span>CONFIDENTIALITY BOUNDARY</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    This work is covered by an NDA. The write-up discusses general
                    real-time computer vision challenges (latency, lighting shifts,
                    filtering false alarms) without any client details, code, or
                    screenshots.
                  </p>
                </div>
              </div>
            </article>

            {/* 04 AP Labz */}
            <article className="grid grid-cols-1 gap-8 pt-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-accent-ink tabular-nums">
                  {apLabz.index} · {apLabz.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                  <Link
                    href={`/work/${apLabz.slug}`}
                    className="transition-colors duration-150 hover:text-accent-ink"
                  >
                    {apLabz.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-pretty text-ink-subtle">
                  {apLabz.tagline} {apLabz.summary}
                </p>
                <div className="mt-6">
                  <Link
                    href={`/work/${apLabz.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-ink"
                  >
                    <span>Read more</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="border border-rule bg-canvas p-5">
                  <p className="font-mono text-xs text-ink-subtle">
                    WHAT IT FOCUSES ON
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-ink-subtle">
                    <li>· Scoping practical user problems before writing code</li>
                    <li>· Keeping architectures modular and easy to maintain</li>
                    <li>· Shipping clean interfaces alongside solid backends</li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Interactive RAG Demo — tucked cleanly after the work */}
      <section
        id="trace-a-system"
        aria-labelledby="trace-demo-heading"
        className="border-b border-rule bg-canvas py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs text-signal-ink">
              INTERACTIVE DEMO · RAGOPS
            </p>
            <h2
              id="trace-demo-heading"
              className="mt-1.5 font-heading text-3xl font-semibold text-ink sm:text-4xl"
            >
              See how an AI search bug happens
            </h2>
            <p className="mt-3 text-base leading-relaxed text-pretty text-ink-subtle">
              An illustrative walkthrough from RAGOps using sample data. Switch
              between a healthy run, a chunking bug, and missing docs, then
              click any step to inspect what happened.
            </p>
          </div>
          <SystemTrace embedded />
        </div>
      </section>

      {/* 4. Notes + About */}
      <section
        id="notes"
        aria-labelledby="notes-heading"
        className="border-b border-rule bg-surface py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left: Notes */}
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
                        {entry.displayDate} · {entry.readingTime}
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

            {/* Right: Short About + Currently Exploring */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-accent-ink">ABOUT ME</p>
                <h2 className="mt-1 font-heading text-2xl font-semibold text-ink">
                  Background
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-pretty text-ink-subtle sm:text-base">
                  {profileContent.intro[0]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-pretty text-ink-subtle sm:text-base">
                  {profileContent.intro[1]}
                </p>
                <Link
                  href="/about"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-ink"
                >
                  <span>Full profile &amp; exploring log</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>

              <div className="border-t border-rule pt-6">
                <p className="font-mono text-xs text-ink-subtle">
                  CURRENTLY EXPLORING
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
