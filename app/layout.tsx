import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Sans,
  Inter,
  Newsreader,
} from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";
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
    default: `${siteConfig.owner} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.owner}`,
  },
  description:
    "Darsh Ayde is a Computer Engineering student, Backend AI Engineering Intern at FlyRank AI, and founder of AP Labz building Python, Go, FastAPI, PyTorch, RAG, and GCP systems.",
  authors: [{ name: siteConfig.owner, url: siteConfig.siteUrl }],
  creator: siteConfig.owner,
  publisher: siteConfig.owner,
  keywords: [
    "Darsh Ayde",
    "AI ML Engineer",
    "Backend Engineer",
    "Python",
    "Go",
    "FastAPI",
    "PyTorch",
    "Computer Vision",
    "RAGOps",
    "Graph RAG",
    "FalkorDB",
    "Google Cloud Platform",
    "FlyRank AI",
    "AP Labz",
    "Vadodara",
  ],
  alternates: {
    types: {
      "application/rss+xml": absoluteUrl("/feed.xml"),
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.owner,
    title: `${siteConfig.owner} — ${siteConfig.role}`,
    description: siteConfig.hero.supportingCopy,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.owner} — ${siteConfig.role}`,
    description: siteConfig.hero.supportingCopy,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
