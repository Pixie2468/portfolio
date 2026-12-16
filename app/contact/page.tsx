import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactSection } from "@/components/contact-section";
import { JsonLd } from "@/components/json-ld";
import { buildPageMetadata, getContactJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Darsh Ayde by email or phone for backend and AI/ML engineering roles, internships, open-source work, or custom builds with AP Labz.",
  path: "/contact",
  keywords: ["Contact Darsh Ayde", "darshayde@gmail.com", "AP Labz", "Vadodara"],
});

export default function ContactPage() {
  return (
    <div>
      <JsonLd data={getContactJsonLd()} />
      <header className="border-b border-rule bg-surface-muted/45">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <p className="mt-6 font-mono text-xs text-accent-ink">CONTACT</p>
          <h1 className="mt-2 font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
            Contact.
          </h1>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
            Direct email or phone is the fastest way to reach me for engineering
            roles, collaborations, or AP Labz inquiries.
          </p>
        </div>
      </header>

      <ContactSection standalone />
    </div>
  );
}
