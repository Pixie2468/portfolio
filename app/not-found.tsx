import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
      <p className="font-mono text-xs text-accent-ink">404</p>
      <h1 className="mt-3 font-heading text-4xl font-medium text-ink sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-subtle">
        That route doesn&apos;t exist or moved. Head back to the home page or
        check the projects list.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-colors duration-150 hover:bg-accent-ink"
        >
          <ArrowLeftIcon className="size-4" />
          <span>Home</span>
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center border border-rule-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent"
        >
          View projects
        </Link>
      </div>
    </div>
  );
}
