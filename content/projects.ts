import type { SystemDomainId } from "./systems-map";

export type ProjectDiagramKind =
  | "ragops"
  | "nourisher"
  | "cctv"
  | "ap-labz";

export interface ProjectDecision {
  title: string;
  rationale: string;
  tradeoff: string;
}

export interface ProjectLinkItem {
  label: string;
  href: string | null;
  note: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  status: string;
  confidential?: boolean;
  domains: SystemDomainId[];
  focusTags: string[];
  diagramKind: ProjectDiagramKind;
  diagramCaption: string;
  overview: string[];
  problem: {
    statement: string;
    points: string[];
  };
  approach: {
    summary: string;
    layers: Array<{
      label: string;
      detail: string;
    }>;
  };
  decisions: ProjectDecision[];
  challenges: Array<{
    challenge: string;
    handling: string;
  }>;
  results: {
    statusNote: string;
    items: string[];
  };
  improvements: string[];
  links: {
    github: ProjectLinkItem;
    live: ProjectLinkItem;
  };
  hasInteractiveTrace?: boolean;
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "ragops",
    index: "01",
    title: "RAGOps",
    tagline:
      "An open-source debugging and evaluation tool for AI search (RAG) pipelines.",
    summary:
      "Helps developers trace where an AI answer went wrong across document retrieval, prompt context, and model generation — usable from both a CLI and a web dashboard.",
    category: "Open Source · AI Tooling",
    status: "Active engineering project",
    domains: ["intelligence", "systems", "infrastructure", "products"],
    focusTags: [
      "LLM Tracing",
      "Automated Evaluation",
      "RAG Pipelines",
      "Observability",
      "CLI & Web Dashboard",
    ],
    diagramKind: "ragops",
    diagramCaption:
      "FIG. 01 — Conceptual RAGOps capture path spanning pipeline spans, evaluation checks, CLI workflows, and inspection UI.",
    overview: [
      "Retrieval-Augmented Generation systems rarely break in a single obvious place. An answer that looks confident can come from a missed retrieval chunk, an over-trimmed context window, a prompt regression, or a quiet model swap.",
      "RAGOps approaches that debugging problem from an observability standpoint: capture structured traces across each stage of a RAG run, pair them with automated evaluation checks, and inspect failures through either a terminal-first CLI or a web dashboard.",
    ],
    problem: {
      statement:
        "Most RAG prototypes stop at a notebook or demo script, leaving teams guessing when answer quality drifts.",
      points: [
        "Final outputs hide whether a failure originated in retrieval, context assembly, or generation.",
        "Manual spot-checking does not scale when prompts, chunking strategies, or embedding models change.",
        "Developers need quick local feedback in the CLI alongside deeper visual inspection for multi-step traces.",
      ],
    },
    approach: {
      summary:
        "Model every pipeline execution as an inspectable trace made of discrete, linked spans — separating data capture from evaluation logic and presentation.",
      layers: [
        {
          label: "Trace Capture",
          detail:
            "Record incoming query metadata, retrieved candidate chunks, assembled context payloads, model parameters, and stage timings as linked spans.",
        },
        {
          label: "Automated Evaluation",
          detail:
            "Evaluate retrieval relevance, context grounding, and answer quality as decoupled checks that attach structured scores and notes to existing traces.",
        },
        {
          label: "CLI Workflow",
          detail:
            "Provide a developer-friendly terminal path for inspecting runs, triggering evaluations, and iterating locally without leaving the editor loop.",
        },
        {
          label: "Web Dashboard",
          detail:
            "Surface trace timelines, context inspections, and evaluation breakdowns in a clear browser interface designed for debugging regressions.",
        },
      ],
    },
    decisions: [
      {
        title: "Span-based trace model over flat logs",
        rationale:
          "Separating query, retrieval, context processing, generation, and evaluation into explicit parent-child spans lets engineers pinpoint which stage regressed instead of scanning raw prompt dumps.",
        tradeoff:
          "Structured spans require more upfront schema discipline than appending unstructured text logs.",
      },
      {
        title: "Decoupling evaluation from generation",
        rationale:
          "Running automated evaluators as a distinct phase keeps primary response flows simpler and allows checks to be re-run when rubrics or judge prompts evolve.",
        tradeoff:
          "Evaluation signals arrive slightly later than synchronous assertions, so teams have to distinguish online latency from offline scoring.",
      },
      {
        title: "Dual CLI and web dashboard surfaces",
        rationale:
          "Local iteration favors concise CLI commands and diffable outputs, while debugging dense retrieved context benefits from a spatial web timeline.",
        tradeoff:
          "Maintaining two surfaces requires shared data contracts so terminal output and dashboard views never disagree.",
      },
    ],
    challenges: [
      {
        challenge: "Balancing trace completeness with storage weight",
        handling:
          "Capturing full prompt text and every retrieved chunk quickly bloats traces, so separating metadata headers from expandable stage payloads keeps inspection readable.",
      },
      {
        challenge: "Making automated evaluation signals trustworthy",
        handling:
          "LLM-based or heuristic scores can mislead if treated as ground truth without context; presenting checks alongside the underlying evidence keeps humans in control of diagnosis.",
      },
      {
        challenge: "Keeping instrumentation unobtrusive",
        handling:
          "An observability layer should never become the hardest part of a pipeline to maintain, pushing the design toward clear stage boundaries and minimal boilerplate.",
      },
    ],
    results: {
      statusNote:
        "No external production benchmarks or unverified adoption numbers are listed here. Verified capabilities focus on architectural clarity and end-to-end workflow design.",
      items: [
        "Unified conceptual model linking stage-level RAG traces with automated evaluation records.",
        "Complementary CLI and web dashboard workflows supporting both local debugging and deeper inspection.",
        "Interactive six-stage Trace a System walkthrough available directly inside this portfolio using clearly labeled representative sample data.",
      ],
    },
    improvements: [
      "Add regression diffing across saved evaluation datasets to compare chunking and prompt revisions side by side.",
      "Expand exporter compatibility with standard telemetry conventions such as OpenTelemetry spans.",
      "Support richer retrieval diagnostics covering hybrid lexical/dense rank fusion and citation coverage checks.",
      "Publish reproducible benchmark fixtures and setup guides once public repository links are finalized.",
    ],
    links: {
      github: {
        label: "GitHub Repository",
        href: null,
        note: "Public link pending verification",
      },
      live: {
        label: "Interactive Trace Walkthrough",
        href: "/#trace-a-system",
        note: "Representative demo trace embedded in this atlas",
      },
    },
    hasInteractiveTrace: true,
  },
  {
    slug: "nourisher",
    index: "02",
    title: "NourisHer",
    tagline:
      "An AI-powered web application backed by cloud infrastructure and grounded retrieval.",
    summary:
      "Pairs a structured backend and cloud setup with retrieval-augmented generation so responses stay anchored to curated source material instead of open-ended model guesses.",
    category: "Full-Stack · Cloud & AI",
    status: "Engineering case study",
    domains: ["intelligence", "systems", "infrastructure", "products"],
    focusTags: [
      "Application Architecture",
      "Cloud Engineering",
      "Backend Development",
      "RAG Integration",
    ],
    diagramKind: "nourisher",
    diagramCaption:
      "FIG. 02 — High-level NourisHer system layers separating client experience, backend API orchestration, retrieval store, and cloud runtime.",
    overview: [
      "NourisHer explores how to bring retrieval-augmented AI into a real user-facing application where trust, response clarity, and backend reliability matter as much as model capability.",
      "Rather than treating the LLM as the entire backend, the project frames generation as one component inside a structured cloud application with explicit data boundaries, API contracts, and operational safeguards.",
    ],
    problem: {
      statement:
        "General-purpose language models often generate plausible-sounding guidance that lacks grounding, personalization context, or consistent structure.",
      points: [
        "Direct model wrappers struggle to keep answers anchored to curated reference material.",
        "User-facing AI workflows still require conventional backend discipline: authentication boundaries, input validation, error handling, and predictable persistence.",
        "Cloud deployment introduces practical trade-offs around latency, cost control, and separating long-running retrieval or ingestion work from interactive requests.",
      ],
    },
    approach: {
      summary:
        "Structure the application as clean vertical layers so the AI integration remains replaceable, inspectable, and anchored by conventional backend engineering.",
      layers: [
        {
          label: "Client Application",
          detail:
            "Present clear, approachable workflows that expose loading states, grounded context cues, and graceful fallbacks instead of hiding system behavior behind a blank chat box.",
        },
        {
          label: "Backend API Layer",
          detail:
            "Validate requests, enforce application rules, orchestrate retrieval calls, and assemble structured prompts before invoking generation.",
        },
        {
          label: "RAG & Knowledge Layer",
          detail:
            "Manage curated source documents, chunking boundaries, and retrieval queries so generated answers draw from relevant context instead of pure model recall.",
        },
        {
          label: "Cloud Infrastructure",
          detail:
            "Isolate environment configuration, persistent storage, and service deployment behind clean operational boundaries suitable for iterative shipping.",
        },
      ],
    },
    decisions: [
      {
        title: "Keep orchestration in the backend, not the client",
        rationale:
          "Centralizing retrieval, prompt construction, and validation in the backend protects secrets, keeps business logic testable, and makes response contracts predictable.",
        tradeoff:
          "Adds an explicit network boundary and requires careful timeout and fallback design across upstream model calls.",
      },
      {
        title: "Separate knowledge ingestion from user requests",
        rationale:
          "Document cleaning, chunking, and indexing follow a different cadence and failure profile than interactive queries.",
        tradeoff:
          "Requires documenting update workflows so curated knowledge stays synchronized with what the app retrieves.",
      },
      {
        title: "Grounded responses over open-ended generation",
        rationale:
          "Constraining answers around retrieved context reduces drift and makes it easier to spot when source coverage is missing.",
        tradeoff:
          "Retrieval misses become immediately visible, making chunking quality and query framing critical engineering tasks.",
      },
    ],
    challenges: [
      {
        challenge: "Managing latency across retrieval and generation hops",
        handling:
          "Chaining storage lookup, retrieval, and model generation compounds delays; minimizing unnecessary round-trips and designing clear progressive feedback protects perceived responsiveness.",
      },
      {
        challenge: "Handling imperfect retrieval gracefully",
        handling:
          "When retrieved context is thin, surfacing explicit uncertainty or safe fallback guidance is preferable to forcing an overconfident generated reply.",
      },
      {
        challenge: "Bridging application state with cloud operations",
        handling:
          "Keeping configuration externalized and service boundaries narrow makes it easier to debug failures across local development and cloud deployments.",
      },
    ],
    results: {
      statusNote:
        "No user counts, clinical claims, or performance metrics are included here because none are verified in this repository.",
      items: [
        "End-to-end applied AI architecture connecting cloud infrastructure, backend orchestration, and retrieval-augmented generation.",
        "Clear separation between user experience, API validation, knowledge retrieval, and runtime infrastructure.",
        "Practical engineering blueprint for iterating on grounding quality without rewriting the core application.",
      ],
    },
    improvements: [
      "Instrument every retrieval and generation call with structured trace spans compatible with RAGOps workflows.",
      "Introduce automated regression checks across representative user queries whenever knowledge sources or prompts change.",
      "Add tighter caching and retry budgets around external model and retrieval dependencies.",
      "Document verified deployment topology and link the live repository once published.",
    ],
    links: {
      github: {
        label: "GitHub Repository",
        href: null,
        note: "Public link pending verification",
      },
      live: {
        label: "Live Deployment",
        href: null,
        note: "Not linked until verified public URL is available",
      },
    },
  },
  {
    slug: "cctv-monitoring",
    index: "03",
    title: "CCTV Monitoring System",
    tagline:
      "Real-time computer vision pipeline for monitoring live video feeds (summarized under NDA).",
    summary:
      "Worked on applying convolutional neural networks (CNNs) to real-time visual monitoring. Shared strictly at a high level with no confidential data, screenshots, or internal details.",
    category: "Computer Vision · NDA Summary",
    status: "NDA — High-level overview only",
    confidential: true,
    domains: ["intelligence", "systems"],
    focusTags: [
      "Computer Vision",
      "CNN Architectures",
      "Real-Time Pipelines",
      "NDA-Safe Summary",
    ],
    diagramKind: "cctv",
    diagramCaption:
      "FIG. 03 — Generalized, non-proprietary reference boundary illustrating how video ingestion, vision inference, and event review remain decoupled. No confidential topology is depicted.",
    overview: [
      "This project involved applying machine learning and convolutional neural network (CNN) architectures to real-time CCTV monitoring scenarios.",
      "Because the engagement is covered by a non-disclosure agreement, this entry intentionally stays at a high, anonymized level. It omits client identities, operational locations, screenshots, datasets, model weights, proprietary architecture, and implementation specifics.",
    ],
    problem: {
      statement:
        "Continuous video feeds generate far more visual information than human operators can reliably watch in real time.",
      points: [
        "Manual monitoring suffers from fatigue and makes timely review difficult across simultaneous feeds.",
        "Real-time visual analysis operates under strict latency, throughput, and environmental variability constraints.",
        "False positives erode operator trust just as quickly as missed events undermine usefulness.",
      ],
    },
    approach: {
      summary:
        "At a conceptual level, the work separates stream ingestion, CNN-based visual inference, post-processing logic, and operator-facing alerting into distinct responsibilities.",
      layers: [
        {
          label: "Stream Boundary [Redacted]",
          detail:
            "Continuous visual input normalized at a clear boundary before entering downstream analysis. Specific protocols and camera details are withheld under NDA.",
        },
        {
          label: "Vision Inference Layer",
          detail:
            "CNN-based classification/detection stage designed to process frames within practical real-time budgets while keeping inference concerns isolated from business logic.",
        },
        {
          label: "Temporal Filtering",
          detail:
            "Conceptually separates raw per-frame predictions from higher-confidence event signals to reduce noise before surfacing alerts.",
        },
        {
          label: "Review Interface [Redacted]",
          detail:
            "Human-facing notification boundary kept intentionally outside the model loop. Operational interfaces and deployment specifics are excluded.",
        },
      ],
    },
    decisions: [
      {
        title: "Decouple raw inference from alerting rules",
        rationale:
          "Keeping model predictions separate from event-filtering logic allows operational sensitivity to be tuned without retraining or modifying core vision components.",
        tradeoff:
          "Introduces an additional post-processing boundary that must be evaluated alongside raw model behavior.",
      },
      {
        title: "Prioritize real-time stability over chasing peak benchmark scores",
        rationale:
          "In continuous monitoring, predictable frame handling and bounded backpressure matter more than marginal gains on offline static sets.",
        tradeoff:
          "Requires balancing model complexity against hardware headroom and end-to-end delay.",
      },
    ],
    challenges: [
      {
        challenge: "Environmental drift and visual variability",
        handling:
          "Real-world feeds vary in lighting, angle, occlusion, and motion compared to clean reference data, reinforcing the need to reason about failure modes rather than single-frame accuracy.",
      },
      {
        challenge: "Managing false-positive fatigue",
        handling:
          "Treating alerts as a human-attention budget emphasizes confidence filtering and reviewable context over noisy raw triggers.",
      },
      {
        challenge: "Communicating engineering work responsibly under NDA",
        handling:
          "Documenting only general systems principles and trade-offs demonstrates engineering judgment while strictly protecting confidential work.",
      },
    ],
    results: {
      statusNote:
        "No metrics, accuracy scores, latency figures, screenshots, or client outcomes are disclosed for this project due to NDA obligations.",
      items: [
        "Hands-on exposure to connecting CNN-based computer vision models with real-time monitoring constraints.",
        "Practical appreciation for noise filtering, backpressure, and human-in-the-loop reliability in continuous ML systems.",
      ],
    },
    improvements: [
      "In general non-proprietary terms, any similar real-time vision pipeline benefits from systematic edge-case evaluation across lighting and occlusion shifts.",
      "Clear drift monitoring and privacy-first data retention boundaries should be designed before scaling feed counts.",
    ],
    links: {
      github: {
        label: "Source Repository",
        href: null,
        note: "Private / unavailable — covered under NDA",
      },
      live: {
        label: "Live Preview",
        href: null,
        note: "Unavailable — confidential engagement",
      },
    },
  },
  {
    slug: "ap-labz",
    index: "04",
    title: "AP Labz",
    tagline:
      "A software and product-building initiative for turning engineering ideas into working tools.",
    summary:
      "Where I scope, architect, and ship practical software products and experiments — focusing on clean execution and real usability rather than demos.",
    category: "Software & Product Building",
    status: "Ongoing engineering initiative",
    domains: ["products", "systems"],
    focusTags: [
      "Product Building",
      "Software Delivery",
      "Technical Direction",
      "Applied Engineering",
    ],
    diagramKind: "ap-labz",
    diagramCaption:
      "FIG. 04 — Product engineering cycle used inside AP Labz: scoping real constraints, prototyping cleanly, validating with users, and hardening systems.",
    overview: [
      "AP Labz is a software and engineering initiative centered on building purposeful digital products rather than isolated technical demos.",
      "Inside The Systems Atlas, it represents the entrepreneurial side of engineering work: framing ambiguous problems, choosing pragmatic architectures, coordinating delivery, and owning how software holds up once real users interact with it.",
    ],
    problem: {
      statement:
        "Good engineering ideas often stall between an initial prototype and something cohesive enough for real people to rely on.",
      points: [
        "Over-engineering early kills momentum before product assumptions are tested.",
        "Under-engineering core boundaries creates brittle software that breaks as soon as scope grows.",
        "Builders need a repeatable rhythm that links problem discovery, architecture, interface clarity, and delivery.",
      ],
    },
    approach: {
      summary:
        "Operate with a compact, pragmatic engineering loop that favors clear scoping, maintainable foundations, and honest iteration.",
      layers: [
        {
          label: "Problem Framing",
          detail:
            "Define the concrete user workflow, technical constraints, and non-goals before choosing frameworks or writing code.",
        },
        {
          label: "Pragmatic Architecture",
          detail:
            "Keep systems modular and legible — introducing complexity only where reliability, scale, or team boundaries actually require it.",
        },
        {
          label: "Interface & Execution",
          detail:
            "Pair solid backend logic with calm, usable interfaces so the underlying engineering feels direct and dependable.",
        },
        {
          label: "Feedback & Hardening",
          detail:
            "Observe how shipped workflows behave, capture edge cases, and refine structure based on real evidence rather than speculation.",
        },
      ],
    },
    decisions: [
      {
        title: "Keep the initiative grounded in shipping over branding",
        rationale:
          "Software earns trust through clarity, reliability, and problem fit rather than grand claims or inflated positioning.",
        tradeoff:
          "Less flashy marketing polish upfront, more focus on architecture, usability, and execution quality.",
      },
      {
        title: "Right-size stacks to the problem",
        rationale:
          "Selecting boring, composable tools where they fit preserves engineering energy for the genuinely hard domain problems.",
        tradeoff:
          "Requires resisting novelty for its own sake when evaluating emerging frameworks.",
      },
    ],
    challenges: [
      {
        challenge: "Balancing exploration with delivery focus",
        handling:
          "Time-boxing experiments separately from core product paths keeps curiosity alive without destabilizing shipped software.",
      },
      {
        challenge: "Maintaining high quality across multiple engineering hats",
        handling:
          "Clear written specs, small reusable components, and disciplined reviews help keep architecture and UX coherent.",
      },
    ],
    results: {
      statusNote:
        "No revenue figures, client counts, or testimonials are included here. This entry focuses strictly on engineering approach and product direction.",
      items: [
        "Established a repeatable engineering framework bridging product ideation, architecture, and execution.",
        "Serves as a practical proving ground for developer tooling, applied AI workflows, and backend systems.",
      ],
    },
    improvements: [
      "Document public build logs and architectural post-mortems for individual experiments shipped through the initiative.",
      "Share verified links to public releases as they mature.",
    ],
    links: {
      github: {
        label: "Organization / Code",
        href: null,
        note: "Public link pending verification",
      },
      live: {
        label: "Public Site",
        href: null,
        note: "Public link pending verification",
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectCaseStudy;
  next: ProjectCaseStudy;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
