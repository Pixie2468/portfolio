"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { traceScenarios } from "@/content/rag-trace";
import { cn } from "@/lib/cn";
import { TRANSITION_FAST } from "@/lib/motion";
import { ArrowLeftIcon, ArrowRightIcon, TerminalIcon } from "./icons";

interface SystemTraceProps {
  embedded?: boolean;
}

const TONE_STYLES = {
  ok: {
    activeBtn: "border-accent bg-accent text-surface",
    outcomeBadge: "border-accent/40 bg-highlight text-accent-ink",
  },
  error: {
    activeBtn: "border-signal bg-signal text-surface",
    outcomeBadge: "border-signal/40 bg-signal-wash text-signal-ink",
  },
  warn: {
    activeBtn: "border-ink bg-ink text-surface",
    outcomeBadge: "border-rule-strong bg-surface-muted text-ink",
  },
} as const;

export function SystemTrace({ embedded = false }: SystemTraceProps) {
  const defaultScenario =
    traceScenarios.find((item) => item.id === "bad-chunking") ??
    traceScenarios[0];
  const [scenarioId, setScenarioId] = useState<string>(
    defaultScenario?.id ?? "",
  );
  const [stageIndex, setStageIndex] = useState(
    defaultScenario?.id === "bad-chunking" ? 1 : 0,
  );
  const prefersReducedMotion = useReducedMotion();

  const scenario =
    traceScenarios.find((item) => item.id === scenarioId) ?? traceScenarios[0];
  if (!scenario || scenario.stages.length === 0) {
    return null;
  }
  const stage = scenario.stages[stageIndex] ?? scenario.stages[0];
  const maxStageMs = Math.max(...scenario.stages.map((item) => item.durationMs));
  const scenarioStyle = TONE_STYLES[scenario.outcomeTone] ?? TONE_STYLES.ok;

  function handleScenarioChange(nextId: string) {
    setScenarioId(nextId);
    setStageIndex(nextId === "bad-chunking" ? 1 : 0);
  }

  function handleStageKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % scenario.stages.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + scenario.stages.length) % scenario.stages.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = scenario.stages.length - 1;
    }

    if (next !== null) {
      event.preventDefault();
      setStageIndex(next);
      document
        .getElementById(`trace-stage-${embedded ? "emb-" : ""}${next}`)
        ?.focus();
    }
  }

  const content = (
    <div className="space-y-6">
      {/* Control toolbar */}
      <div className="flex flex-col gap-3 border-y border-rule bg-surface px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="border border-accent/35 bg-highlight px-2 py-0.5 font-medium text-accent-ink">
            ILLUSTRATIVE DEMO
          </span>
          <span className="text-ink-subtle tabular-nums">
            {scenario.traceId} · {scenario.totalDuration}
          </span>
        </div>

        <div
          role="group"
          aria-label="Choose a RAG scenario to trace"
          className="flex flex-wrap gap-1.5"
        >
          {traceScenarios.map((item) => {
            const active = item.id === scenario.id;
            const style = TONE_STYLES[item.outcomeTone] ?? TONE_STYLES.ok;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleScenarioChange(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-150",
                  active
                    ? style.activeBtn
                    : "border-rule bg-canvas text-ink-subtle hover:border-rule-strong hover:text-ink",
                )}
              >
                <span>{item.label}</span>
                <span className={active ? "text-surface/85" : "text-ink-muted"}>
                  {item.shortTag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Query + outcome */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="max-w-[54ch] font-serif text-xl italic leading-snug text-ink sm:text-2xl">
          &ldquo;{scenario.query}&rdquo;
        </p>
        <p
          className={cn(
            "shrink-0 border px-2.5 py-1 font-mono text-xs font-medium",
            scenarioStyle.outcomeBadge,
          )}
        >
          {scenario.outcomeSummary}
        </p>
      </div>

      {/* Synchronized CLI Terminal + Waterfall left / Span Inspector right */}
      <div className="grid grid-cols-1 gap-7 border-t border-rule pt-6 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-5">
          {/* Synchronized CLI Replay */}
          <div className="border border-ink/80 bg-terminal text-canvas">
            <div className="flex items-center justify-between border-b border-surface/15 px-3 py-2 font-mono text-xs">
              <span className="inline-flex items-center gap-2 text-accent-soft">
                <TerminalIcon className="size-3.5" />
                <span>ragops cli (demo)</span>
              </span>
              <span className="text-canvas/60 tabular-nums">{scenario.traceId}</span>
            </div>
            <div className="p-3 font-mono text-xs leading-relaxed">
              <p className="text-canvas/90">
                <span className="text-accent-soft">$</span> ragops inspect{" "}
                {scenario.traceId} --spans
              </p>
              <ul className="mt-2.5 space-y-1">
                {scenario.stages.map((item, idx) => {
                  const active = idx === stageIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setStageIndex(idx)}
                        className={cn(
                          "flex w-full items-center justify-between gap-2 px-1.5 py-0.5 text-left tabular-nums transition-colors duration-100",
                          active
                            ? "bg-accent/35 text-surface"
                            : "text-canvas/70 hover:text-surface",
                        )}
                      >
                        <span className="truncate">
                          {active ? "▸" : " "} {item.step}.{item.shortLabel.toLowerCase()}
                        </span>
                        <span
                          className={
                            item.status === "error"
                              ? "text-[#F7A894]"
                              : item.status === "warn"
                                ? "text-[#F7D794]"
                                : "text-[#A9C4FA]"
                          }
                        >
                          {item.status === "error"
                            ? "FAIL"
                            : item.status === "warn"
                              ? "WARN"
                              : "OK"}{" "}
                          · {item.durationMs}ms
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Interactive Latency Waterfall */}
          <div role="tablist" aria-label="RAG pipeline trace stages" className="space-y-1.5">
            <p className="font-mono text-xs text-ink-subtle">
              SPAN WATERFALL (CLICK TO INSPECT)
            </p>
            {scenario.stages.map((item, index) => {
              const active = index === stageIndex;
              const widthPct = Math.max(
                8,
                Math.round((item.durationMs / maxStageMs) * 100),
              );

              return (
                <button
                  key={item.id}
                  id={`trace-stage-${embedded ? "emb-" : ""}${index}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls={`trace-panel-${embedded ? "emb-" : ""}${item.id}`}
                  onClick={() => setStageIndex(index)}
                  onKeyDown={(event) => handleStageKeyDown(event, index)}
                  className={cn(
                    "grid w-full grid-cols-12 items-center gap-2 border-l-2 px-3 py-2 text-left transition-colors duration-150",
                    active
                      ? item.status === "error"
                        ? "border-signal bg-signal-wash"
                        : "border-accent bg-highlight"
                      : "border-rule bg-surface hover:border-rule-strong",
                  )}
                >
                  <span className="col-span-5 flex items-center gap-2 text-xs">
                    <span className="font-mono text-ink-subtle tabular-nums">
                      {item.step}
                    </span>
                    <span className={cn("truncate text-ink", active ? "font-medium" : "")}>
                      {item.shortLabel}
                    </span>
                  </span>

                  <span className="col-span-5 h-2 bg-surface-muted">
                    <motion.span
                      key={`${scenario.id}-${item.id}`}
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      style={{
                        width: `${widthPct}%`,
                        transformOrigin: "left center",
                      }}
                      className={cn(
                        "block h-full",
                        item.status === "error"
                          ? "bg-signal"
                          : item.status === "warn"
                            ? "bg-ink"
                            : active
                              ? "bg-accent"
                              : "bg-accent-soft",
                      )}
                    />
                  </span>

                  <span className="col-span-2 text-right font-mono text-xs text-ink-subtle tabular-nums">
                    {item.durationMs}ms
                  </span>
                </button>
              );
            })}

            <div className="flex items-center justify-between pt-2 font-mono text-xs">
              <button
                type="button"
                disabled={stageIndex === 0}
                onClick={() => setStageIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1 text-ink-subtle hover:text-ink disabled:opacity-40"
              >
                <ArrowLeftIcon className="size-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => setStageIndex(0)}
                className="text-accent-ink underline underline-offset-4 hover:text-ink"
              >
                Reset
              </button>
              <button
                type="button"
                disabled={stageIndex === scenario.stages.length - 1}
                onClick={() =>
                  setStageIndex((prev) =>
                    Math.min(scenario.stages.length - 1, prev + 1),
                  )
                }
                className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent-ink disabled:opacity-40"
              >
                <span>Next</span>
                <ArrowRightIcon className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Explanation + Darsh's note + JSON span */}
        <div className="xl:col-span-7 xl:border-l xl:border-rule xl:pl-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario.id}-${stage.id}`}
              id={`trace-panel-${embedded ? "emb-" : ""}${stage.id}`}
              role="tabpanel"
              aria-labelledby={`trace-stage-${embedded ? "emb-" : ""}${stageIndex}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={TRANSITION_FAST}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums">
                <span className="font-medium text-accent-ink">
                  SPAN {stage.step} · {stage.component}
                </span>
                <span className="text-ink-subtle">{stage.latencyLabel}</span>
                {stage.status === "error" ? (
                  <span className="bg-signal px-2 py-0.5 font-medium text-surface">
                    SILENT BUG
                  </span>
                ) : stage.status === "warn" ? (
                  <span className="border border-rule-strong bg-surface-muted px-2 py-0.5 text-ink">
                    WARNING
                  </span>
                ) : (
                  <span className="border border-accent/30 bg-highlight px-2 py-0.5 text-accent-ink">
                    OK
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-heading text-2xl font-medium text-ink">
                  {stage.label}
                </h3>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-pretty text-ink sm:text-base">
                  {stage.whatHappens}
                </p>
              </div>

              <div className="border-l-2 border-accent bg-highlight/55 px-4 py-3">
                <p className="font-mono text-xs font-medium text-accent-ink">
                  DEBUGGING NOTE
                </p>
                <p className="mt-1 font-serif text-base italic leading-snug text-ink">
                  &ldquo;{stage.cliNote}&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <p className="font-mono text-xs font-medium text-signal-ink">
                    WHAT BREAKS HERE
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-pretty text-ink-subtle">
                    {stage.failureMode}
                  </p>
                </div>

                <div className="border border-ink/80 bg-terminal text-canvas sm:col-span-7">
                  <div className="flex items-center justify-between border-b border-surface/15 px-3 py-1.5 font-mono text-xs">
                    <span className="text-[#A9C4FA]">{stage.payloadTitle}</span>
                    <span className="text-canvas/65">JSON</span>
                  </div>
                  <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-canvas tabular-nums">
                    <code>{JSON.stringify(stage.payload, null, 2)}</code>
                  </pre>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="font-mono text-xs text-ink-subtle">
        Representative demo trace data — not live production metrics.
      </p>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section
      id="trace-a-system"
      aria-labelledby="trace-a-system-heading"
      className="border-b border-rule bg-canvas py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {content}
      </div>
    </section>
  );
}
