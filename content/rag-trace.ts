import traceData from "../data/rag-trace.json";

export interface TraceStage {
  id: string;
  step: string;
  label: string;
  shortLabel: string;
  component: string;
  summary: string;
  whatHappens: string;
  failureMode: string;
  cliNote: string;
  durationMs: number;
  latencyLabel: string;
  status: "ok" | "warn" | "error";
  payloadTitle: string;
  payload: Record<string, unknown>;
}

export interface TraceScenario {
  id: string;
  label: string;
  shortTag: string;
  description: string;
  query: string;
  traceId: string;
  totalMs: number;
  totalDuration: string;
  outcomeSummary: string;
  outcomeTone: "ok" | "warn" | "error";
  stages: TraceStage[];
}

export const traceScenarios: TraceScenario[] =
  traceData as unknown as TraceScenario[];
