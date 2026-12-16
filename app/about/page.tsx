import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { CurrentlyExploring } from "@/components/currently-exploring";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.owner} — engineering interests, approach to building reliable AI/ML and backend systems, and active areas of exploration.`,
};

export default function AboutPage() {
  return (
    <div>
      <header className="border-b border-rule bg-surface-muted/45">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
          <p className="font-mono text-xs text-accent-ink">PROFILE · ABOUT</p>
          <h1 className="mt-3 max-w-[20ch] font-heading text-4xl font-medium text-balance text-ink sm:text-5xl">
            Engineering with curiosity and operational discipline.
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-ink-subtle sm:text-lg">
            How I approach building software, the engineering questions I spend
            time on, and what is currently on my workbench.
          </p>
        </div>
      </header>

      <AboutSection standalone />
      <CurrentlyExploring />
      <ContactSection />
    </div>
  );
}
