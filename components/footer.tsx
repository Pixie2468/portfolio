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
            {siteConfig.role} · {siteConfig.location}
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
          {siteConfig.links.github ? (
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
            >
              GitHub
            </a>
          ) : null}
          {siteConfig.links.linkedin ? (
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
            >
              LinkedIn
            </a>
          ) : null}
          {siteConfig.links.aplabz ? (
            <a
              href={siteConfig.links.aplabz}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
            >
              AP Labz
            </a>
          ) : null}
          {siteConfig.links.resume ? (
            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
            >
              Resume
            </a>
          ) : null}
          <a
            href="/feed.xml"
            className="text-ink-subtle transition-colors duration-150 hover:text-accent-ink"
          >
            RSS
          </a>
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
