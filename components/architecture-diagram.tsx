import type { ProjectDiagramKind } from "@/content/projects";

interface ArchitectureDiagramProps {
  kind?: ProjectDiagramKind;
  layers?: Array<{ label: string; detail: string }>;
  caption?: string;
  compact?: boolean;
}

export function ArchitectureDiagram({
  kind = "auto",
  layers = [],
  caption,
  compact = false,
}: ArchitectureDiagramProps) {
  return (
    <figure className="border border-rule bg-surface p-3.5 sm:p-4">
      <div className="blueprint-grid overflow-hidden border border-rule bg-canvas/75">
        {kind === "ragops" ? <RagOpsDiagram /> : null}
        {kind === "dearai" ? <DearAiDiagram /> : null}
        {kind === "cctv" ? <CctvDiagram /> : null}
        {kind === "ml-utils" ? <MlUtilsDiagram /> : null}
        {kind === "ap-labz" ? <ApLabzDiagram /> : null}
        {kind === "auto" ? <AutoLayersDiagram layers={layers} /> : null}
      </div>
      {caption && !compact ? (
        <figcaption className="mt-3 font-mono text-xs leading-relaxed text-ink-subtle">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function AutoLayersDiagram({
  layers,
}: {
  layers: Array<{ label: string; detail: string }>;
}) {
  const items = layers.slice(0, 4);
  if (items.length === 0) {
    return <ApLabzDiagram />;
  }

  return (
    <svg
      viewBox="0 0 640 210"
      role="img"
      aria-label={`System architecture layers: ${items.map((i) => i.label).join(", ")}`}
      className="block h-auto w-full"
    >
      {items.map((layer, index) => {
        const width = 132;
        const gap = 16;
        const startX = Math.round(
          (640 - (items.length * width + (items.length - 1) * gap)) / 2,
        );
        const x = startX + index * (width + gap);
        const highlight = index === 1;
        return (
          <g key={layer.label}>
            <rect
              x={x}
              y={54}
              width={width}
              height="82"
              fill={highlight ? "#E6EEFC" : "#FFFDF8"}
              stroke={highlight ? "#1A47C4" : "#C9C2B4"}
              strokeWidth="1.25"
            />
            <text
              x={x + 12}
              y={76}
              fontSize="10"
              fill="#163B9E"
              className="font-mono"
            >
              {String(index + 1).padStart(2, "0")}
            </text>
            <text
              x={x + 12}
              y={98}
              fontSize="12"
              fontWeight="600"
              fill="#171C19"
              className="font-heading"
            >
              {layer.label.slice(0, 16)}
            </text>
            <text
              x={x + 12}
              y={116}
              fontSize="9"
              fill="#525A55"
              className="font-mono"
            >
              system layer
            </text>
            {index < items.length - 1 ? (
              <g>
                <line
                  x1={x + width}
                  y1={95}
                  x2={x + width + gap}
                  y2={95}
                  stroke="#1A47C4"
                  strokeWidth="1.25"
                />
                <polygon
                  points={`${x + width + gap},95 ${x + width + gap - 5},91 ${x + width + gap - 5},99`}
                  fill="#1A47C4"
                />
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

function RagOpsDiagram() {
  return (
    <svg
      viewBox="0 0 640 240"
      role="img"
      aria-label="RAGOps architecture showing Query, Hybrid Retrieval, Context, and Generation feeding Span Telemetry, 5-Stage Evaluation, CLI, and Dashboard."
      className="block h-auto w-full"
    >
      {[
        { x: 24, label: "01 Query", sub: "trace root", fill: "#FFFDF8", stroke: "#171C19" },
        { x: 176, label: "02 Hybrid", sub: "vector + lexical", fill: "#E6EEFC", stroke: "#1A47C4" },
        { x: 328, label: "03 Context", sub: "rank & policy", fill: "#FFFDF8", stroke: "#171C19" },
        { x: 480, label: "04 Generate", sub: "model & citations", fill: "#E6EEFC", stroke: "#1A47C4" },
      ].map((box, index) => (
        <g key={box.label}>
          <rect x={box.x} y={34} width="132" height="58" fill={box.fill} stroke={box.stroke} strokeWidth="1.25" />
          <text x={box.x + 12} y={58} fontSize="12" fontWeight="600" fill="#171C19" className="font-heading">
            {box.label}
          </text>
          <text x={box.x + 12} y={76} fontSize="10" fill="#525A55" className="font-mono">
            {box.sub}
          </text>
          {index < 3 ? (
            <g>
              <line x1={box.x + 132} y1={63} x2={box.x + 152} y2={63} stroke="#1A47C4" strokeWidth="1.25" />
              <polygon points={`${box.x + 152},63 ${box.x + 146},59 ${box.x + 146},67`} fill="#1A47C4" />
            </g>
          ) : null}
          <line x1={box.x + 66} y1={92} x2={box.x + 66} y2={124} stroke="#1A47C4" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={box.x + 66} cy={124} r="2.5" fill="#1A47C4" />
        </g>
      ))}

      <line x1="90" y1="124" x2="546" y2="124" stroke="#1A47C4" strokeWidth="1.5" />
      <rect x="224" y="114" width="192" height="20" fill="#1A47C4" />
      <text x="320" y="128" fontSize="10" textAnchor="middle" fill="#FFFDF8" className="font-mono">
        SPAN &amp; LATENCY TELEMETRY
      </text>

      {[
        { x: 36, label: "5-Stage Eval", sub: "citations & approval", accent: "#B83518" },
        { x: 236, label: "CLI Inspector", sub: "local trace diffs", accent: "#1A47C4" },
        { x: 436, label: "Web Dashboard", sub: "waterfall & queues", accent: "#171C19" },
      ].map((surface) => (
        <g key={surface.label}>
          <line x1={surface.x + 84} y1={134} x2={surface.x + 84} y2={160} stroke="#171C19" strokeWidth="1" />
          <rect x={surface.x} y={160} width="168" height="54" fill="#FFFDF8" stroke="#C9C2B4" strokeWidth="1" />
          <rect x={surface.x} y={160} width="168" height="3" fill={surface.accent} />
          <text x={surface.x + 12} y={185} fontSize="11.5" fontWeight="600" fill="#171C19" className="font-heading">
            {surface.label}
          </text>
          <text x={surface.x + 12} y={202} fontSize="9.5" fill="#525A55" className="font-mono">
            {surface.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function DearAiDiagram() {
  return (
    <svg
      viewBox="0 0 640 240"
      role="img"
      aria-label="DearAI Backend architecture connecting WebSocket Client, FastAPI and Go API with JWT auth, FalkorDB Graph RAG, and Vertex AI Gemini."
      className="block h-auto w-full"
    >
      <rect x="28" y="64" width="128" height="108" fill="#FFFDF8" stroke="#C9C2B4" strokeWidth="1" />
      <rect x="28" y="64" width="128" height="24" fill="#EFEAE0" stroke="#C9C2B4" strokeWidth="1" />
      <text x="40" y="80" fontSize="10" fill="#525A55" className="font-mono">
        TRANSPORT
      </text>
      <text x="40" y="114" fontSize="13" fontWeight="600" fill="#171C19" className="font-heading">
        WebSockets
      </text>
      <text x="40" y="132" fontSize="10" fill="#525A55" className="font-mono">
        real-time turns
      </text>
      <text x="40" y="148" fontSize="10" fill="#525A55" className="font-mono">
        JWT sessions
      </text>

      <line x1="156" y1="118" x2="196" y2="118" stroke="#1A47C4" strokeWidth="1.5" />
      <polygon points="196,118 190,114 190,122" fill="#1A47C4" />

      <rect x="196" y="42" width="168" height="152" fill="#E6EEFC" stroke="#1A47C4" strokeWidth="1.5" />
      <rect x="196" y="42" width="168" height="26" fill="#1A47C4" />
      <text x="208" y="59" fontSize="10" fill="#FFFDF8" className="font-mono">
        BACKEND SERVICES
      </text>
      <text x="208" y="92" fontSize="13" fontWeight="600" fill="#171C19" className="font-heading">
        FastAPI &amp; Go
      </text>
      <line x1="208" y1="106" x2="352" y2="106" stroke="#6F8EE0" strokeWidth="1" />
      <text x="208" y="126" fontSize="10" fill="#171C19" className="font-mono">
        · JWT validation
      </text>
      <text x="208" y="144" fontSize="10" fill="#171C19" className="font-mono">
        · graph lookup
      </text>
      <text x="208" y="162" fontSize="10" fill="#171C19" className="font-mono">
        · prompt assembly
      </text>
      <text x="208" y="180" fontSize="10" fill="#171C19" className="font-mono">
        · stream dispatch
      </text>

      <line x1="364" y1="74" x2="412" y2="74" stroke="#1A47C4" strokeWidth="1.25" />
      <line x1="364" y1="126" x2="412" y2="126" stroke="#171C19" strokeWidth="1.25" />
      <line x1="364" y1="178" x2="412" y2="178" stroke="#171C19" strokeWidth="1.25" />

      {[
        { y: 42, label: "FalkorDB Graph RAG", sub: "persistent entity memory", fill: "#FFFDF8", stroke: "#1A47C4" },
        { y: 98, label: "Vertex AI (Gemini)", sub: "grounded generation", fill: "#FFFDF8", stroke: "#C9C2B4" },
        { y: 154, label: "Session Store", sub: "auth & turn state", fill: "#FFFDF8", stroke: "#C9C2B4" },
      ].map((item) => (
        <g key={item.label}>
          <rect x="412" y={item.y} width="198" height="44" fill={item.fill} stroke={item.stroke} strokeWidth="1.25" />
          <text x="424" y={item.y + 19} fontSize="12" fontWeight="600" fill="#171C19" className="font-heading">
            {item.label}
          </text>
          <text x="424" y={item.y + 34} fontSize="9.5" fill="#525A55" className="font-mono">
            {item.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function CctvDiagram() {
  return (
    <svg
      viewBox="0 0 640 220"
      role="img"
      aria-label="High-level NDA-safe diagram for multi-location CCTV monitoring showing redacted feeds, CNN/ResNet inference, operational dashboard, and GCP data warehouse."
      className="block h-auto w-full"
    >
      <rect
        x="22"
        y="22"
        width="596"
        height="176"
        fill="none"
        stroke="#B83518"
        strokeWidth="1.25"
        strokeDasharray="6 4"
      />
      <rect x="36" y="12" width="212" height="20" fill="#B83518" />
      <text x="46" y="25" fontSize="9.5" fill="#FFFDF8" className="font-mono">
        NDA · HIGH-LEVEL REFERENCE
      </text>

      {[
        { x: 38, title: "CCTV Feeds", sub: "[REDACTED]", fill: "#FCEAE5", stroke: "#B83518", dashed: true },
        { x: 184, title: "CNN / ResNet", sub: "fire · crowd · work", fill: "#FFFDF8", stroke: "#1A47C4", dashed: false },
        { x: 330, title: "Ops Dashboard", sub: "alerts & events", fill: "#FFFDF8", stroke: "#171C19", dashed: false },
        { x: 476, title: "GCP Warehouse", sub: "backup & history", fill: "#E6EEFC", stroke: "#1A47C4", dashed: false },
      ].map((block, index) => (
        <g key={block.title}>
          <rect
            x={block.x}
            y={76}
            width="128"
            height="74"
            fill={block.fill}
            stroke={block.stroke}
            strokeWidth="1.25"
            strokeDasharray={block.dashed ? "4 3" : undefined}
          />
          <text x={block.x + 12} y={106} fontSize="12" fontWeight="600" fill="#171C19" className="font-heading">
            {block.title}
          </text>
          <text x={block.x + 12} y={126} fontSize="9.5" fill="#525A55" className="font-mono">
            {block.sub}
          </text>
          {index < 3 ? (
            <g>
              <line x1={block.x + 128} y1={113} x2={block.x + 146} y2={113} stroke="#171C19" strokeWidth="1.25" />
              <polygon points={`${block.x + 146},113 ${block.x + 140},109 ${block.x + 140},117`} fill="#171C19" />
            </g>
          ) : null}
        </g>
      ))}

      <text x="320" y="182" textAnchor="middle" fontSize="9.5" fill="#9E2B12" className="font-mono">
        Client sites, datasets, model weights, and internal schemas withheld under NDA.
      </text>
    </svg>
  );
}

function MlUtilsDiagram() {
  const steps = [
    { x: 34, code: "01", title: "Datasets", sub: "loaders & splits", fill: "#FFFDF8", stroke: "#C9C2B4" },
    { x: 182, code: "02", title: "Train Loop", sub: "PyTorch core", fill: "#E6EEFC", stroke: "#1A47C4" },
    { x: 330, code: "03", title: "Evaluate", sub: "shared metrics", fill: "#FFFDF8", stroke: "#C9C2B4" },
    { x: 478, code: "04", title: "Plugins", sub: "custom hooks", fill: "#FFFDF8", stroke: "#171C19" },
  ];

  return (
    <svg
      viewBox="0 0 640 210"
      role="img"
      aria-label="ML_Utils PyTorch library design linking Datasets, Training Loop, Evaluation, and Plugin Extensions."
      className="block h-auto w-full"
    >
      {steps.map((step, index) => (
        <g key={step.code}>
          <rect x={step.x} y={54} width="132" height="72" fill={step.fill} stroke={step.stroke} strokeWidth="1.25" />
          <text x={step.x + 12} y={76} fontSize="10" fill="#163B9E" className="font-mono">
            {step.code}
          </text>
          <text x={step.x + 12} y={96} fontSize="13.5" fontWeight="600" fill="#171C19" className="font-heading">
            {step.title}
          </text>
          <text x={step.x + 12} y={114} fontSize="9.5" fill="#525A55" className="font-mono">
            {step.sub}
          </text>
          {index < 3 ? (
            <g>
              <line x1={step.x + 132} y1={90} x2={step.x + 148} y2={90} stroke="#1A47C4" strokeWidth="1.25" />
              <polygon points={`${step.x + 148},90 ${step.x + 142},86 ${step.x + 142},94`} fill="#1A47C4" />
            </g>
          ) : null}
        </g>
      ))}

      <path d="M 544 126 L 544 164 L 248 164 L 248 126" fill="none" stroke="#1A47C4" strokeWidth="1.25" strokeDasharray="4 3" />
      <polygon points="248,126 244,133 252,133" fill="#1A47C4" />
      <rect x="304" y="154" width="184" height="20" fill="#E6EEFC" stroke="#1A47C4" strokeWidth="1" />
      <text x="396" y="168" fontSize="9.5" textAnchor="middle" fill="#163B9E" className="font-mono">
        LIFECYCLE HOOKS
      </text>
    </svg>
  );
}

function ApLabzDiagram() {
  const steps = [
    { x: 34, code: "01", title: "Scope", sub: "workflow map", fill: "#FFFDF8", stroke: "#C9C2B4", text: "#171C19" },
    { x: 182, code: "02", title: "Build", sub: "API & UI", fill: "#FFFDF8", stroke: "#C9C2B4", text: "#171C19" },
    { x: 330, code: "03", title: "Automate", sub: "agents & jobs", fill: "#E6EEFC", stroke: "#1A47C4", text: "#171C19" },
    { x: 478, code: "04", title: "Ship", sub: "Docker & cloud", fill: "#FFFDF8", stroke: "#C9C2B4", text: "#171C19" },
  ];

  return (
    <svg
      viewBox="0 0 640 210"
      role="img"
      aria-label="AP Labz delivery workflow: Scope, Build, Automate, and Ship."
      className="block h-auto w-full"
    >
      {steps.map((step, index) => (
        <g key={step.code}>
          <rect x={step.x} y={54} width="132" height="72" fill={step.fill} stroke={step.stroke} strokeWidth="1.25" />
          <text x={step.x + 12} y={76} fontSize="10" fill="#163B9E" className="font-mono">
            {step.code}
          </text>
          <text x={step.x + 12} y={96} fontSize="13.5" fontWeight="600" fill={step.text} className="font-heading">
            {step.title}
          </text>
          <text x={step.x + 12} y={114} fontSize="9.5" fill="#525A55" className="font-mono">
            {step.sub}
          </text>
          {index < 3 ? (
            <g>
              <line x1={step.x + 132} y1={90} x2={step.x + 148} y2={90} stroke="#1A47C4" strokeWidth="1.25" />
              <polygon points={`${step.x + 148},90 ${step.x + 142},86 ${step.x + 142},94`} fill="#1A47C4" />
            </g>
          ) : null}
        </g>
      ))}

      <path d="M 544 126 L 544 164 L 100 164 L 100 126" fill="none" stroke="#1A47C4" strokeWidth="1.25" strokeDasharray="4 3" />
      <polygon points="100,126 96,133 104,133" fill="#1A47C4" />
      <rect x="242" y="154" width="156" height="20" fill="#E6EEFC" stroke="#1A47C4" strokeWidth="1" />
      <text x="320" y="168" fontSize="9.5" textAnchor="middle" fill="#163B9E" className="font-mono">
        APLABZ.IN DELIVERY
      </text>
    </svg>
  );
}
