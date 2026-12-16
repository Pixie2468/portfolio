"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";
import { TRANSITION_FAST } from "@/lib/motion";
import { CloseIcon, MenuIcon } from "./icons";

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const menuOpen = openForPathname === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    firstMobileLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPathname(null);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-canvas/95 pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpenForPathname(null)}
          className="inline-flex items-baseline gap-2 text-ink transition-colors duration-150 hover:text-accent-ink"
        >
          <span className="font-heading text-base font-semibold text-ink">
            {siteConfig.owner}
          </span>
          <span className="hidden font-mono text-xs text-ink-subtle sm:inline">
            · AI · ML · DL · Backend
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {siteConfig.nav.map((item) => {
            const active = isActiveRoute(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-1.5 text-sm transition-colors duration-150",
                  active
                    ? "font-medium text-accent-ink"
                    : "text-ink-subtle hover:text-ink",
                )}
              >
                <span>{item.label}</span>
                {active ? (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={TRANSITION_FAST}
                    className="absolute right-3 bottom-0 left-3 h-0.5 bg-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <a
          href={`mailto:${siteConfig.email}`}
          className="hidden font-mono text-xs text-ink-subtle transition-colors duration-150 hover:text-accent-ink md:inline-block"
        >
          {siteConfig.email}
        </a>

        <button
          ref={toggleRef}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() =>
            setOpenForPathname((prev) => (prev === pathname ? null : pathname))
          }
          className="inline-flex size-9 items-center justify-center border border-rule bg-surface text-ink transition-colors duration-150 hover:border-rule-strong md:hidden"
        >
          {menuOpen ? <CloseIcon className="size-4" /> : <MenuIcon className="size-4" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={TRANSITION_FAST}
            className="border-t border-rule bg-surface md:hidden"
          >
            <ul className="mx-auto flex max-w-5xl flex-col divide-y divide-rule px-5 py-2">
              {siteConfig.nav.map((item, idx) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenForPathname(null)}
                      className={cn(
                        "flex items-center justify-between py-3.5 text-base",
                        active ? "font-medium text-accent-ink" : "text-ink",
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-ink-subtle tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
              <li className="py-3.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-mono text-xs text-accent-ink underline underline-offset-4 hover:text-ink"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
