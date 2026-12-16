import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactSection } from "@/components/contact-section";
import { CurrentlyExploring } from "@/components/currently-exploring";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/content/site";
import { buildPageMetadata, getAboutJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "About Darsh Ayde — Computer Engineering student at KPGU Vadodara, Backend AI Engineering Intern at FlyRank AI, and Founder of AP Labz.",
  path: "/about",
  type: "profile",
  keywords: [
    "Darsh Ayde",
    "KPGU Vadodara",
    "FlyRank AI",
    "AP Labz",
    "Backend AI Engineer",
    "Python Go FastAPI PyTorch",
  ],
});

export default function AboutPage() {
  return (
    <div>
      <JsonLd data={getAboutJsonLd()} />
      <header className="border-b border-rule bg-surface-muted/45">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <p className="mt-6 font-mono text-xs text-accent-ink">ABOUT</p>
          <h1 className="mt-2 max-w-[20ch] font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
            {siteConfig.owner}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
            Computer Engineering student in Vadodara working on backend
            services, applied AI/ML, computer vision, and cloud data pipelines.
          </p>
        </div>
      </header>

      <AboutSection standalone />
      <CurrentlyExploring />
      <ContactSection />
    </div>
  );
}
