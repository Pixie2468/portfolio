import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-surface-muted/45 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-base font-medium text-ink">
            {siteConfig.owner}
          </p>
          <p className="mt-1 text-sm text-ink-subtle">
            {siteConfig.role}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-mono text-xs text-accent-ink underline underline-offset-4 hover:text-ink"
          >
            {siteConfig.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
