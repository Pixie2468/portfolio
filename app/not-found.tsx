import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
      <p className="font-mono text-xs text-accent-ink">ERROR · 404</p>
      <h1 className="mt-3 font-heading text-4xl font-medium text-ink sm:text-5xl">
        Page not indexed in the atlas.
      </h1>
      <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-subtle">
        The route you followed does not exist or may have moved. You can return
        to the main index or browse the engineering case files directly.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-colors duration-150 hover:bg-accent-ink"
        >
          <ArrowLeftIcon className="size-4" />
          <span>Return to home</span>
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center border border-rule-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent"
        >
          Browse work
        </Link>
      </div>
    </div>
  );
}
