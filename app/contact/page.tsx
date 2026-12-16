import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.owner} regarding systems architecture, AI/ML engineering, open-source work, or projects in The Systems Atlas.`,
};

export default function ContactPage() {
  return (
    <div>
      <header className="border-b border-rule bg-surface-muted/45">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
          <p className="font-mono text-xs text-accent-ink">
            CORRESPONDENCE · CONTACT
          </p>
          <h1 className="mt-3 font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
            Contact.
          </h1>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
            No bloated contact form — reach out directly by email or start a
            technical conversation about anything documented in this atlas.
          </p>
        </div>
      </header>

      <ContactSection standalone />
    </div>
  );
}
