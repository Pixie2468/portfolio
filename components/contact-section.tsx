"use client";

import { useState } from "react";
import { siteConfig } from "@/content/site";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  MailIcon,
} from "./icons";

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={standalone ? "py-14 md:py-20" : "bg-canvas py-20 md:py-24"}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border border-rule bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium text-accent-ink">
              CONTACT · {siteConfig.location.toUpperCase()}
            </p>
            <h2
              id="contact-heading"
              className="mt-4 max-w-[19ch] font-serif text-3xl font-normal italic leading-[1.1] text-balance text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Get in touch.
            </h2>
            <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-pretty text-ink-subtle">
              Reach out by email for backend or AI/ML roles, collaborations,
              custom software projects via AP Labz, or questions about anything
              here.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-surface transition-colors duration-150 hover:bg-accent-ink"
              >
                <MailIcon className="size-4" />
                <span>{siteConfig.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex h-11 items-center gap-2 border border-rule-strong bg-canvas px-4 font-mono text-xs text-ink transition-colors duration-150 hover:border-accent"
              >
                {copied ? (
                  <>
                    <CheckIcon className="size-3.5 text-accent-ink" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="size-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
            <span aria-live="polite" className="sr-only">
              {copied ? "Email address copied to clipboard." : ""}
            </span>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-8">
            <p className="font-mono text-xs font-medium text-ink-subtle">
              LINKS &amp; RESUME
            </p>
            <ul className="mt-4 divide-y divide-rule border-t border-b border-rule text-sm">
              {siteConfig.phone ? (
                <li className="flex items-center justify-between gap-4 py-3.5">
                  <span className="font-medium text-ink">Phone</span>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="font-mono text-xs text-accent-ink hover:text-ink tabular-nums"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
              ) : null}
              <li className="flex items-center justify-between gap-4 py-3.5">
                <span className="font-medium text-ink">GitHub</span>
                {siteConfig.links.github ? (
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent-ink hover:text-ink"
                  >
                    <span>
                      {siteConfig.links.github.replace(/^https?:\/\/(www\.)?/, "")}
                    </span>
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                ) : (
                  <a
                    href={`mailto:${siteConfig.email}?subject=GitHub%20profile%20link`}
                    className="font-mono text-xs text-ink-subtle underline underline-offset-4 hover:text-ink"
                  >
                    Ask by email
                  </a>
                )}
              </li>
              <li className="flex items-center justify-between gap-4 py-3.5">
                <span className="font-medium text-ink">LinkedIn</span>
                {siteConfig.links.linkedin ? (
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent-ink hover:text-ink"
                  >
                    <span>
                      {siteConfig.links.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                    </span>
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                ) : (
                  <a
                    href={`mailto:${siteConfig.email}?subject=LinkedIn%20connection`}
                    className="font-mono text-xs text-ink-subtle underline underline-offset-4 hover:text-ink"
                  >
                    Ask by email
                  </a>
                )}
              </li>
              {siteConfig.links.aplabz ? (
                <li className="flex items-center justify-between gap-4 py-3.5">
                  <span className="font-medium text-ink">AP Labz</span>
                  <a
                    href={siteConfig.links.aplabz}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent-ink hover:text-ink"
                  >
                    <span>
                      {siteConfig.links.aplabz.replace(/^https?:\/\/(www\.)?/, "")}
                    </span>
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                </li>
              ) : null}
              <li className="flex items-center justify-between gap-4 py-3.5">
                <span className="font-medium text-ink">Resume</span>
                {siteConfig.links.resume ? (
                  <a
                    href={siteConfig.links.resume}
                    download
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-ink underline underline-offset-4 hover:text-ink"
                  >
                    <DownloadIcon className="size-3.5" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <a
                    href={`mailto:${siteConfig.email}?subject=Resume%20request`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle underline underline-offset-4 hover:text-ink"
                  >
                    <MailIcon className="size-3.5" />
                    <span>Request PDF</span>
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
