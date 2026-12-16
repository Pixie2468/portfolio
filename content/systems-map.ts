export type SystemDomainId =
  | "intelligence"
  | "systems"
  | "infrastructure"
  | "products";

export interface SystemNode {
  id: SystemDomainId;
  code: string;
  title: string;
  subtitle: string;
  diagramSubtitle: string;
  description: string;
  disciplines: string[];
  connections: SystemDomainId[];
  connectionLabels: Partial<Record<SystemDomainId, string>>;
  projectSlugs: string[];
  coordinates: {
    x: number;
    y: number;
  };
  roleNote: string;
}

export const systemNodes: SystemNode[] = [
  {
    id: "intelligence",
    code: "01",
    title: "Intelligence",
    subtitle: "AI, ML, LLMs & agents",
    diagramSubtitle: "AI · ML · LLMs · Agents",
    description:
      "Designing retrieval pipelines, evaluation harnesses, model integrations, and vision workflows that stay grounded under real inputs rather than cherry-picked prompts.",
    disciplines: [
      "Retrieval-Augmented Generation",
      "LLM evaluation & grounding",
      "Agentic tool workflows",
      "Computer vision & CNNs",
    ],
    connections: ["systems", "products", "infrastructure"],
    connectionLabels: {
      systems: "Inference APIs & orchestration",
      products: "Interactive reasoning flows",
      infrastructure: "Telemetry & eval pipelines",
    },
    projectSlugs: ["ragops", "nourisher", "cctv-monitoring"],
    coordinates: { x: 185, y: 120 },
    roleNote: "Where probabilistic models meet deterministic checks.",
  },
  {
    id: "systems",
    code: "02",
    title: "Systems",
    subtitle: "Backend, APIs & distributed logic",
    diagramSubtitle: "Backend · APIs · Distributed",
    description:
      "Building typed service boundaries, asynchronous ingestion paths, and failure-aware orchestration so model calls and application state behave predictably under load.",
    disciplines: [
      "API & service design",
      "Distributed coordination",
      "Async queues & retries",
      "Latency & failure isolation",
    ],
    connections: ["intelligence", "infrastructure", "products"],
    connectionLabels: {
      intelligence: "Structured tool & RAG calls",
      infrastructure: "Runtime state & storage",
      products: "Predictable client contracts",
    },
    projectSlugs: ["ragops", "nourisher", "cctv-monitoring"],
    coordinates: { x: 575, y: 120 },
    roleNote: "Where reliability boundaries turn prototypes into software.",
  },
  {
    id: "infrastructure",
    code: "03",
    title: "Infrastructure",
    subtitle: "Cloud, observability, DBs & deployment",
    diagramSubtitle: "Cloud · Tracing · Storage",
    description:
      "Treating tracing, storage, cloud networking, and reproducible environments as first-class engineering concerns — making regressions visible before users report them.",
    disciplines: [
      "LLM tracing & observability",
      "Cloud engineering & deployment",
      "Relational & vector storage",
      "CI checks & local workflows",
    ],
    connections: ["intelligence", "systems", "products"],
    connectionLabels: {
      intelligence: "Trace spans & eval storage",
      systems: "Deployment & health signals",
      products: "Operational dashboards & CLIs",
    },
    projectSlugs: ["ragops", "nourisher"],
    coordinates: { x: 575, y: 340 },
    roleNote: "Where operational visibility closes the engineering loop.",
  },
  {
    id: "products",
    code: "04",
    title: "Products",
    subtitle: "Applications, developer tools & delivery",
    diagramSubtitle: "Apps · CLIs · Developer tools",
    description:
      "Shipping clear interfaces, CLIs, and end-to-end applications where complex underlying machinery feels direct, trustworthy, and straightforward to operate.",
    disciplines: [
      "Developer tools & CLIs",
      "Observability dashboards",
      "Applied AI web apps",
      "Technical product execution",
    ],
    connections: ["intelligence", "systems", "infrastructure"],
    connectionLabels: {
      intelligence: "Human-in-the-loop controls",
      systems: "Typed end-to-end UX",
      infrastructure: "Self-serve inspection views",
    },
    projectSlugs: ["ragops", "nourisher", "ap-labz"],
    coordinates: { x: 185, y: 340 },
    roleNote: "Where engineering depth becomes legible to real people.",
  },
];

export interface SystemEdge {
  from: SystemDomainId;
  to: SystemDomainId;
  label: string;
  path: string;
  labelX: number;
  labelY: number;
}

export const systemEdges: SystemEdge[] = [
  {
    from: "intelligence",
    to: "systems",
    label: "orchestration",
    path: "M 295 120 L 465 120",
    labelX: 380,
    labelY: 108,
  },
  {
    from: "systems",
    to: "infrastructure",
    label: "runtime & state",
    path: "M 575 168 L 575 292",
    labelX: 646,
    labelY: 230,
  },
  {
    from: "infrastructure",
    to: "products",
    label: "telemetry & CLI",
    path: "M 465 340 L 295 340",
    labelX: 380,
    labelY: 362,
  },
  {
    from: "products",
    to: "intelligence",
    label: "feedback & evals",
    path: "M 185 292 L 185 168",
    labelX: 112,
    labelY: 230,
  },
  {
    from: "intelligence",
    to: "infrastructure",
    label: "trace spans",
    path: "M 260 168 L 380 230 L 500 292",
    labelX: 380,
    labelY: 210,
  },
  {
    from: "systems",
    to: "products",
    label: "contracts",
    path: "M 500 168 L 380 230 L 260 292",
    labelX: 380,
    labelY: 258,
  },
];

export function getSystemNode(id: SystemDomainId): SystemNode {
  const node = systemNodes.find((item) => item.id === id);
  if (!node) {
    throw new Error(`Unknown system domain: ${id}`);
  }
  return node;
}
