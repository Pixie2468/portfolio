export interface ExploringItem {
  period: string;
  topic: string;
  area: string;
  note: string;
}

export const profileContent = {
  intro: [
    "I'm Darsh Ayde, a software engineer interested in AI/ML systems and the backend infrastructure that keeps them reliable.",
    "I spend most of my time looking past the initial prototype: how retrieval behaves when documents change, how tracing catches quiet mistakes, and how clean APIs and cloud infrastructure make AI products dependable.",
  ],
  approach: [
    {
      index: "01",
      title: "Understand the failure modes first",
      detail:
        "Before adding layers or frameworks, map out where inputs, upstream APIs, or retrieval steps are most likely to drift.",
    },
    {
      index: "02",
      title: "Separate probabilistic work from deterministic rules",
      detail:
        "Keep validation, orchestration, and observability outside the prompt so systems remain testable and explainable.",
    },
    {
      index: "03",
      title: "Build interfaces that clarify complex systems",
      detail:
        "Whether it is a CLI command, trace timeline, or product UI, good ergonomics reduce guesswork when things go wrong.",
    },
  ],
  interests: [
    {
      label: "AI & ML Engineering",
      detail: "Retrieval-augmented generation, evaluation harnesses, agents, and applied computer vision.",
    },
    {
      label: "Backend & Distributed Systems",
      detail: "API boundaries, async pipelines, fault isolation, and clean data modeling.",
    },
    {
      label: "Infrastructure & Developer Tools",
      detail: "Observability, tracing workflows, cloud deployment, and terminal-first ergonomics.",
    },
  ],
  focusNote:
    "Most of my curiosity sits in AI/ML systems, RAG observability, backend infrastructure, and developer tools — software where correctness and explainability matter as much as capability.",
  currentlyExploring: [
    {
      period: "ONGOING",
      topic: "Automated RAG evaluation & regression suites",
      area: "AI Infrastructure",
      note: "Designing lightweight checks that compare retrieval quality and grounding across prompt and chunking revisions.",
    },
    {
      period: "CURRENT",
      topic: "OpenTelemetry-compatible LLM tracing patterns",
      area: "Observability",
      note: "Exploring how standard span hierarchies capture token usage, retrieval metadata, and evaluation annotations cleanly.",
    },
    {
      period: "ACTIVE",
      topic: "Failure-aware agent & tool orchestration",
      area: "Distributed Systems",
      note: "Studying timeouts, retries, idempotency, and bounded loops for multi-step workflows that call external tools.",
    },
    {
      period: "STUDYING",
      topic: "Hybrid retrieval & ranking trade-offs",
      area: "Information Retrieval",
      note: "Comparing lexical, dense, and reranked pipelines in terms of latency, debuggability, and index maintenance.",
    },
    {
      period: "BUILDING",
      topic: "Developer-facing CLIs paired with web inspection UIs",
      area: "Developer Tools",
      note: "Iterating on shared schemas that keep terminal diagnostics and browser timelines strictly consistent.",
    },
  ] satisfies ExploringItem[],
} as const;
