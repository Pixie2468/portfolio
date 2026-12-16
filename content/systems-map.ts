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
    title: "AI & ML",
    subtitle: "PyTorch, CNNs, RAG & Graph RAG",
    diagramSubtitle: "PyTorch · CNNs · RAG · Graph RAG",
    description:
      "Training and wiring PyTorch vision models, hybrid-vector RAG, and FalkorDB Graph RAG pipelines with Vertex AI Gemini and LangChain.",
    disciplines: [
      "Retrieval-Augmented Generation",
      "Graph RAG on FalkorDB",
      "CNN & ResNet computer vision",
      "PyTorch training & eval",
    ],
    connections: ["systems", "products", "infrastructure"],
    connectionLabels: {
      systems: "FastAPI & Go APIs",
      products: "Agent workflows",
      infrastructure: "Tracing & evaluation",
    },
    projectSlugs: ["ragops", "cctv-monitoring", "dearai-backend", "ml-utils"],
    coordinates: { x: 185, y: 120 },
    roleNote: "Applied models wired into real services.",
  },
  {
    id: "systems",
    code: "02",
    title: "Backend",
    subtitle: "Python, Go, FastAPI & WebSockets",
    diagramSubtitle: "FastAPI · Go · WebSockets · Auth",
    description:
      "Building FastAPI, Flask, and Go services with WebSocket streams, JWT session management, Redis caching, and PostgreSQL.",
    disciplines: [
      "FastAPI, Flask & Go services",
      "Real-time WebSockets",
      "JWT authentication & sessions",
      "PostgreSQL, Redis & FalkorDB",
    ],
    connections: ["intelligence", "infrastructure", "products"],
    connectionLabels: {
      intelligence: "Model & graph queries",
      infrastructure: "Queues & storage",
      products: "Typed API contracts",
    },
    projectSlugs: ["ragops", "cctv-monitoring", "dearai-backend"],
    coordinates: { x: 575, y: 120 },
    roleNote: "Service boundaries, retries, and state.",
  },
  {
    id: "infrastructure",
    code: "03",
    title: "Cloud & Data",
    subtitle: "GCP, Docker & observability",
    diagramSubtitle: "GCP · Docker · Data Warehouses",
    description:
      "Setting up centralized GCP data warehouses, containerized deployments with Docker, and span-level LLM telemetry.",
    disciplines: [
      "Google Cloud Platform (GCP)",
      "Centralized data warehouses",
      "LLM trace & latency telemetry",
      "Docker & Linux workflows",
    ],
    connections: ["intelligence", "systems", "products"],
    connectionLabels: {
      intelligence: "Eval & trace storage",
      systems: "Deployment & backups",
      products: "Dashboards & CLIs",
    },
    projectSlugs: ["ragops", "cctv-monitoring", "dearai-backend"],
    coordinates: { x: 575, y: 340 },
    roleNote: "Storage, telemetry, and cloud runtime.",
  },
  {
    id: "products",
    code: "04",
    title: "Products & Tools",
    subtitle: "CLIs, libraries & AP Labz",
    diagramSubtitle: "CLIs · Libraries · Custom Software",
    description:
      "Shipping developer tools like RAGOps and ML_Utils alongside custom software, AI agents, and workflow automation at AP Labz.",
    disciplines: [
      "CLI & dashboard tooling",
      "Plugin-based Python libraries",
      "React & TypeScript interfaces",
      "Custom client software (AP Labz)",
    ],
    connections: ["intelligence", "systems", "infrastructure"],
    connectionLabels: {
      intelligence: "Human-approval queues",
      systems: "End-to-end apps",
      infrastructure: "Inspection UIs",
    },
    projectSlugs: ["ragops", "ml-utils", "ap-labz"],
    coordinates: { x: 185, y: 340 },
    roleNote: "Software built for people to use daily.",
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
