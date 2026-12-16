import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Sans,
  Inter,
  Newsreader,
} from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { siteConfig } from "@/content/site";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F4EC",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.owner} — ${siteConfig.name}`,
    template: `%s · ${siteConfig.owner}`,
  },
  description:
    "Personal engineering portfolio of Darsh Ayde — building AI/ML systems, RAG observability tools, backend infrastructure, and software that works beyond the demo.",
  authors: [{ name: siteConfig.owner }],
  keywords: [
    "Darsh Ayde",
    "The Systems Atlas",
    "AI Engineering",
    "Machine Learning",
    "Backend Engineering",
    "RAGOps",
    "Observability",
    "Distributed Systems",
    "Developer Tools",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${siteConfig.owner} — ${siteConfig.name}`,
    title: `${siteConfig.owner} — ${siteConfig.name}`,
    description: siteConfig.hero.supportingCopy,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.owner} — ${siteConfig.name}`,
    description: siteConfig.hero.supportingCopy,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${newsreader.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
