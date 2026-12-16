export interface JournalSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    text: string;
  };
  bullets?: string[];
  codeBlock?: {
    label: string;
    code: string;
  };
}

export interface JournalEntry {
  slug: string;
  index: string;
  title: string;
  category: "Observability" | "AI Systems" | "Infrastructure" | "Notes";
  publishedAt: string;
  displayDate: string;
  readingTime: string;
  standfirst: string;
  relatedProjectSlug?: string;
  sections: JournalSection[];
}

export const journalEntries: JournalEntry[] = [
  {
    slug: "why-rag-fails-quietly",
    index: "01",
    title: "Why RAG pipelines fail quietly — and how span boundaries expose them",
    category: "Observability",
    publishedAt: "2026-11-18",
    displayDate: "Nov 2026",
    readingTime: "5 min read",
    standfirst:
      "Most retrieval bugs do not throw exceptions. They return HTTP 200 alongside a fluent answer built from the wrong paragraph.",
    relatedProjectSlug: "ragops",
    sections: [
      {
        heading: "HTTP 200 is a weak signal for probabilistic systems",
        paragraphs: [
          "In conventional backend engineering, a failure usually leaves a sharp edge: a non-2xx response, a stack trace, a timeout, or a failed schema check. Retrieval-Augmented Generation removes that comfort.",
          "A pipeline can execute cleanly, stay inside latency budgets, return well-formatted prose, and still mislead the reader because one upstream chunk was stale, mis-ranked, or clipped away during prompt assembly.",
        ],
      },
      {
        heading: "Decomposing one request into inspectable spans",
        paragraphs: [
          "The most practical shift when debugging RAG is stopping the habit of inspecting only the input question and final output. Once you split execution into explicit stages — query normalization, retrieval, context processing, generation, and evaluation — failures stop feeling mysterious.",
        ],
        bullets: [
          "If the right source never appears in retrieval, tuning the system prompt wastes time.",
          "If the right source appears in retrieval but vanishes before generation, the bug lives in chunk trimming or deduplication.",
          "If the right source enters the prompt cleanly and the answer still contradicts it, the issue belongs to grounding or model behavior.",
        ],
        codeBlock: {
          label: "ILLUSTRATIVE TRACE SHAPE",
          code: `trace_id: "demo-trc-01a4f"
├─ 01.query       (normalized input, pipeline version)
├─ 02.retrieval   (candidate IDs, similarity scores, index tag)
├─ 03.context     (kept vs. dropped chunks, token budget)
├─ 04.generation  (model tag, finish reason, output text)
├─ 05.evaluation  (grounding flag, coverage check, rationale)
└─ 06.persist     (CLI queryable + dashboard timeline)`,
        },
      },
      {
        heading: "Why evaluation belongs beside evidence",
        paragraphs: [
          "Automated evaluators are useful as triage instruments, not as unquestioned judges. Showing a grounding warning directly next to the assembled context lets an engineer confirm in seconds whether the model hallucinated or the corpus simply lacked coverage.",
        ],
        callout: {
          label: "ENGINEERING TAKEAWAY",
          text: "Treat abstention on missing context as a distinct, observable outcome. If safe fallbacks blend silently into healthy runs, corpus gaps stay invisible.",
        },
      },
    ],
  },
  {
    slug: "beyond-the-demo-ai-architecture",
    index: "02",
    title: "The gap between an AI demo and a reliable backend service",
    category: "AI Systems",
    publishedAt: "2026-10-29",
    displayDate: "Oct 2026",
    readingTime: "4 min read",
    standfirst:
      "A compelling prototype proves a model can solve the happy path. Production engineering starts where retries, timeouts, and vague inputs begin.",
    relatedProjectSlug: "nourisher",
    sections: [
      {
        heading: "Demos hide the edges of the graph",
        paragraphs: [
          "Weekend prototypes optimize for one goal: showing what happens when inputs are clean, upstream APIs are fast, and a single developer knows which questions to ask. Turning that idea into dependable software demands respecting every boundary around the model.",
        ],
      },
      {
        heading: "Boring backend patterns still carry most of the weight",
        paragraphs: [
          "When wiring LLMs or retrieval stores into user-facing products, the hardest regressions are rarely exotic math problems. They are classic systems issues wearing new labels.",
        ],
        bullets: [
          "Input validation and request budgets prevent runaway token bills and malformed prompts.",
          "Separating document ingestion from interactive queries keeps slow parsing out of user latency paths.",
          "Explicit timeout and fallback behavior keeps external API hiccups from freezing the interface.",
          "Versioned prompts and configurations make rollbacks straightforward when output quality drifts.",
        ],
      },
      {
        heading: "Design for inspectability early",
        paragraphs: [
          "Even lightweight structured logging pays for itself the first time an unexpected answer shows up. You do not need a massive observability cluster on day one — just disciplined stage boundaries and enough recorded context to reproduce what happened.",
        ],
      },
    ],
  },
  {
    slug: "designing-developer-tools-with-two-surfaces",
    index: "03",
    title: "Pairing a CLI and a web dashboard without duplicating logic",
    category: "Infrastructure",
    publishedAt: "2026-10-08",
    displayDate: "Oct 2026",
    readingTime: "4 min read",
    standfirst:
      "Terminals excel at speed and repeatability; visual interfaces excel at reading dense context. Keeping them aligned starts with the data contract.",
    relatedProjectSlug: "ragops",
    sections: [
      {
        heading: "Each surface solves a different debugging moment",
        paragraphs: [
          "When iterating on a chunking tweak or prompt edit, leaving the editor to click through five browser views creates friction. A crisp CLI command makes tight feedback loops effortless.",
          "Conversely, reading long retrieved passages side by side with stage timings and evaluation notes feels cramped in a narrow terminal pane. That is where a calm, scannable web timeline earns its keep.",
        ],
      },
      {
        heading: "Make the trace contract the single source of truth",
        paragraphs: [
          "The trap in building two surfaces is letting the CLI compute metrics one way while the dashboard formats or aggregates them another. As soon as two views disagree on the same run, engineers stop trusting both.",
        ],
        callout: {
          label: "DESIGN PRINCIPLE",
          text: "Keep ingestion, evaluation verdicts, and summary statistics in one shared layer; let the CLI and dashboard remain thin, opinionated views over identical trace records.",
        },
      },
    ],
  },
  {
    slug: "engineering-under-nda-constraints",
    index: "04",
    title: "Documenting real-time ML systems responsibly under an NDA",
    category: "Notes",
    publishedAt: "2026-09-19",
    displayDate: "Sep 2026",
    readingTime: "3 min read",
    standfirst:
      "Confidentiality does not require silence, and credibility never justifies leaking proprietary details. Good technical judgment respects the boundary.",
    relatedProjectSlug: "cctv-monitoring",
    sections: [
      {
        heading: "Principles travel better than screenshots",
        paragraphs: [
          "When a project involves real-world operational environments — such as continuous visual monitoring — disclosing camera layouts, datasets, or internal implementation specifics is both unethical and unnecessary.",
          "What fellow engineers actually want to understand is how you think about constraints: separating inference from alerting rules, planning for environmental drift, and weighing false positives against operator attention.",
        ],
      },
      {
        heading: "Clear labeling builds trust",
        paragraphs: [
          "Calling a case study anonymized upfront — and explicitly marking redacted boundaries in diagrams — sets honest expectations. It shows that you take both technical rigor and confidentiality commitments seriously.",
        ],
      },
    ],
  },
];

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return journalEntries.find((entry) => entry.slug === slug);
}

export function getAdjacentJournalEntries(slug: string): {
  previous: JournalEntry | null;
  next: JournalEntry | null;
} {
  const index = journalEntries.findIndex((entry) => entry.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? journalEntries[index - 1] : null,
    next: index < journalEntries.length - 1 ? journalEntries[index + 1] : null,
  };
}
