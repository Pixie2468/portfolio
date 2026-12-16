export const siteConfig = {
  name: "The Systems Atlas",
  owner: "Darsh Ayde",
  role: "Software engineer building AI tools, backends, and web apps",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "darshayde@gmail.com",
  availability: {
    active: false,
    label: "AI/ML systems, backend engineering & developer tools",
    detail: "Case files, architecture notes, and experiments.",
  },
  // Populate verified URLs and place a resume PDF at public/resume.pdf when ready.
  // Leaving optional links null prevents broken or fabricated URLs in production.
  links: {
    github: null as string | null,
    linkedin: null as string | null,
    resume: null as string | null,
  },
  focusAreas: [
    "AI & Machine Learning",
    "Backend Engineering",
    "AI Infrastructure",
    "Distributed Systems",
    "Developer Tools",
  ],
  hero: {
    indexLabel: "PORTFOLIO",
    headline: "I build AI tools, backend systems, and web software.",
    supportingCopy:
      "Most of my work focuses on making AI applications dependable in practice — from debugging why a search pipeline gave a wrong answer to building the APIs and cloud infrastructure around it.",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/journal", label: "Notes" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
