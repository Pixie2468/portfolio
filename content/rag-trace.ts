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
  payload: Record<string, string | number | boolean | string[]>;
}

export interface TraceScenario {
  id: "grounded" | "bad-chunking" | "low-context";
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

export const traceScenarios: TraceScenario[] = [
  {
    id: "grounded",
    label: "Healthy run",
    shortTag: "PASS",
    description:
      "Chunks cover the question, context stays inside budget, and grounding checks pass cleanly.",
    query:
      "How does span-based tracing help debug a bad answer in a RAG pipeline?",
    traceId: "demo-trc-01a4f",
    totalMs: 1180,
    totalDuration: "1,180 ms (demo)",
    outcomeSummary: "Grounded answer · All checks passed",
    outcomeTone: "ok",
    stages: [
      {
        id: "incoming-query",
        step: "01",
        label: "Incoming query",
        shortLabel: "Query",
        component: "API Entry · Span root",
        summary:
          "Request enters, gets a trace ID, and logs normalized input metadata.",
        whatHappens:
          "I trim and validate the incoming query, then bind a root trace ID so every retrieval, prompt, and evaluation step stays correlated later.",
        failureMode:
          "No root ID or hidden normalization makes reproducing weird retrievals painful.",
        cliNote:
          "In the CLI, this span is the anchor I filter by when replaying a user report locally.",
        durationMs: 18,
        latencyLabel: "18 ms",
        status: "ok",
        payloadTitle: "span.root (sample)",
        payload: {
          trace_id: "demo-trc-01a4f",
          pipeline: "ragops-docs-demo",
          query_tokens: 15,
          normalized: true,
        },
      },
      {
        id: "retrieval",
        step: "02",
        label: "Retrieval",
        shortLabel: "Retrieve",
        component: "Hybrid Index · Top-K",
        summary:
          "Fetches candidate passages along with rank scores and source IDs.",
        whatHappens:
          "Query terms and embeddings hit the indexed corpus. Every returned chunk carries its source heading and similarity score so I can judge coverage immediately.",
        failureMode:
          "Weak chunk boundaries or stale snapshots quietly drop the single paragraph that mattered.",
        cliNote:
          "First thing I inspect when an answer feels off: did the right source even show up here?",
        durationMs: 142,
        latencyLabel: "142 ms",
        status: "ok",
        payloadTitle: "span.retrieval (sample)",
        payload: {
          top_k: 4,
          candidates_kept: 4,
          sources: [
            "docs/tracing-model.md#spans",
            "docs/eval-loop.md#grounding",
            "docs/cli-workflow.md#inspect",
          ],
          min_score: 0.71,
        },
      },
      {
        id: "context-processing",
        step: "03",
        label: "Context processing",
        shortLabel: "Context",
        component: "Rank & Prompt Builder",
        summary:
          "Deduplicates chunks, trims to token budget, and keeps citation markers intact.",
        whatHappens:
          "Overlapping passages collapse into one clean bundle while preserving source IDs so citations trace back cleanly to exact chunks.",
        failureMode:
          "Aggressive clipping slices away qualifiers or buries the best chunk under noisy neighbors.",
        cliNote:
          "Reading the exact assembled context string solves more bugs than tweaking temperature.",
        durationMs: 26,
        latencyLabel: "26 ms",
        status: "ok",
        payloadTitle: "span.context (sample)",
        payload: {
          chunks_in: 4,
          chunks_selected: 3,
          deduplicated: 1,
          context_tokens: 492,
          budget_tokens: 1200,
        },
      },
      {
        id: "llm-generation",
        step: "04",
        label: "LLM generation",
        shortLabel: "Generate",
        component: "Model Gateway · Completion",
        summary:
          "Sends prompt + curated context and logs model metadata and finish reason.",
        whatHappens:
          "Model tag, temperature, token counts, and raw output get recorded right next to the context that produced them.",
        failureMode:
          "Silent model upgrades or hidden retries shift tone and latency without any git diff.",
        cliNote:
          "Generation dominates total time here — expected, so I watch prompt_tokens closely.",
        durationMs: 784,
        latencyLabel: "784 ms",
        status: "ok",
        payloadTitle: "span.generation (sample)",
        payload: {
          model_tag: "demo-llm-v1",
          temperature: 0.1,
          prompt_tokens: 564,
          output_tokens: 138,
          finish_reason: "stop",
        },
      },
      {
        id: "evaluation",
        step: "05",
        label: "Evaluation",
        shortLabel: "Evaluate",
        component: "Automated Checks · Grounding",
        summary:
          "Checks citations, grounding, and topical relevance right beside retrieved evidence.",
        whatHappens:
          "Fast rule checks verify citation markers while grounding checks confirm claims match the assembled context.",
        failureMode:
          "A single mystery score hides whether the failure came from hallucination or weak retrieval.",
        cliNote:
          "Passing here means 'consistent with evidence', which I still spot-check when rubrics shift.",
        durationMs: 188,
        latencyLabel: "188 ms",
        status: "ok",
        payloadTitle: "span.evaluation (sample)",
        payload: {
          citation_check: "pass",
          grounding_flag: "supported",
          relevance_flag: "on_topic",
        },
      },
      {
        id: "observability",
        step: "06",
        label: "Observability & trace",
        shortLabel: "Observe",
        component: "Trace Store · CLI & UI",
        summary:
          "Persists all six spans as one linked timeline for CLI diffs and visual review.",
        whatHappens:
          "Timings, status markers, source IDs, and evaluation verdicts save under the root trace ID for local slicing or dashboard inspection.",
        failureMode:
          "Scattered service logs force engineers to guess request order from timestamps.",
        cliNote:
          "Clean run saved — becomes a baseline when we change chunk size next week.",
        durationMs: 22,
        latencyLabel: "22 ms",
        status: "ok",
        payloadTitle: "trace.summary (sample)",
        payload: {
          trace_id: "demo-trc-01a4f",
          spans_recorded: 6,
          total_ms: 1180,
          illustrative_only: true,
        },
      },
    ],
  },
  {
    id: "bad-chunking",
    label: "Bad chunking",
    shortTag: "BUG",
    description:
      "Simulates a silent HTTP 200 bug: fixed-width splitting severs a sentence caveat, so generation sounds confident while citing a broken claim.",
    query: "Can staging trace exports be kept longer than 30 days?",
    traceId: "demo-trc-07e9d",
    totalMs: 1246,
    totalDuration: "1,246 ms (demo)",
    outcomeSummary: "HTTP 200 returned, but grounding FAILED — caught at Stage 05",
    outcomeTone: "error",
    stages: [
      {
        id: "incoming-query",
        step: "01",
        label: "Incoming query",
        shortLabel: "Query",
        component: "API Entry · Span root",
        summary: "Looks completely healthy at entry — a normal policy question.",
        whatHappens:
          "Nothing throws an error here. Query parsing succeeds, trace ID is issued, and the pipeline moves straight into retrieval.",
        failureMode:
          "If your monitoring stops at API status codes, this whole failure vanishes.",
        cliNote: "Status 200 OK doesn't tell me anything yet. Keep walking the spans.",
        durationMs: 19,
        latencyLabel: "19 ms",
        status: "ok",
        payloadTitle: "span.root (sample)",
        payload: {
          trace_id: "demo-trc-07e9d",
          pipeline: "ragops-docs-demo",
          http_status: 200,
          sample_data: true,
        },
      },
      {
        id: "retrieval",
        step: "02",
        label: "Retrieval",
        shortLabel: "Retrieve",
        component: "Hybrid Index · High score, clipped chunk",
        summary:
          "Scores look great (0.78), but chunk #12 was split mid-sentence right before 'except staging'.",
        whatHappens:
          "The retriever faithfully pulls chunk #12 because its keywords match — even though fixed-width splitting chopped the exception clause into chunk #13.",
        failureMode:
          "High cosine similarity lies when the chunk boundary severed a negation or exception.",
        cliNote: "Score looked totally healthy at 0.78 — I only caught this by opening the raw chunk text.",
        durationMs: 149,
        latencyLabel: "149 ms",
        status: "warn",
        payloadTitle: "span.retrieval (sample)",
        payload: {
          top_k: 4,
          top_score: 0.78,
          chunk_id: "retention.md#chunk-12",
          chunk_clipped_mid_sentence: true,
          missing_neighbor: "retention.md#chunk-13",
        },
      },
      {
        id: "context-processing",
        step: "03",
        label: "Context processing",
        shortLabel: "Context",
        component: "Rank & Prompt Builder",
        summary:
          "Context fills cleanly with the misleading half-sentence; neighbor chunk #13 never got pulled.",
        whatHappens:
          "The context builder treats chunk #12 as complete, leaving the model reading: 'Exports may be retained up to 90 days...' with no staging caveat.",
        failureMode:
          "Without neighbor-window expansion or heading-aware splitting, partial truths look authoritative.",
        cliNote: "Classic RAG lesson: fix the splitter/context window, don't scream at the prompt.",
        durationMs: 28,
        latencyLabel: "28 ms",
        status: "warn",
        payloadTitle: "span.context (sample)",
        payload: {
          chunks_selected: 3,
          context_tokens: 518,
          includes_exception_clause: false,
          splitter: "fixed_256_no_overlap",
        },
      },
      {
        id: "llm-generation",
        step: "04",
        label: "LLM generation",
        shortLabel: "Generate",
        component: "Model Gateway · Confident wrong answer",
        summary:
          "Model answers fluently: 'Yes, up to 90 days.' It didn't even hallucinate wildly — it trusted a broken chunk.",
        whatHappens:
          "The LLM summarizes the incomplete passage smoothly with a real citation marker pointing to chunk #12, fooling anyone who only skims formatting.",
        failureMode:
          "Fluent prose plus a valid-looking citation link creates false confidence for users.",
        cliNote: "Notice finish_reason is 'stop' and citation syntax is valid. Pure silent regression.",
        durationMs: 816,
        latencyLabel: "816 ms",
        status: "error",
        payloadTitle: "span.generation (sample)",
        payload: {
          model_tag: "demo-llm-v1",
          output_preview: "Yes, trace exports can be retained up to 90 days.",
          citation_present: true,
          finish_reason: "stop",
        },
      },
      {
        id: "evaluation",
        step: "05",
        label: "Evaluation",
        shortLabel: "Evaluate",
        component: "Automated Checks · Contradiction flag",
        summary:
          "Evaluator flags unsupported scope: query asked about 'staging', chunk #12 didn't mention staging.",
        whatHappens:
          "Cross-checking claim entities against retrieved text catches the mismatch immediately and flags the trace for inspection.",
        failureMode:
          "Skip eval checks and this bad answer sits happily in production dashboards until a user notices.",
        cliNote: "This is the exact moment observability pays for itself — one flag, exact chunk ID.",
        durationMs: 210,
        latencyLabel: "210 ms",
        status: "error",
        payloadTitle: "span.evaluation (sample)",
        payload: {
          citation_check: "pass_syntax",
          grounding_flag: "scope_mismatch",
          missing_entity: "staging",
          reviewer_action: "inspect_chunk_boundary",
        },
      },
      {
        id: "observability",
        step: "06",
        label: "Observability & trace",
        shortLabel: "Observe",
        component: "Trace Store · Flagged diff",
        summary:
          "Trace surfaces in the failure queue pointing straight at chunk #12 and splitter config.",
        whatHappens:
          "I open the trace in the web timeline, see the clipped sentence beside the staging question, and turn it into a regression test case after fixing chunk overlap.",
        failureMode:
          "Without trace persistence, reproducing the bug after the next index rebuild becomes guesswork.",
        cliNote: "Fix: switch to heading-aware chunks + overlap, then re-run this exact saved case.",
        durationMs: 24,
        latencyLabel: "24 ms",
        status: "error",
        payloadTitle: "trace.summary (sample)",
        payload: {
          trace_id: "demo-trc-07e9d",
          http_status: 200,
          eval_status: "failed_grounding",
          root_cause_hint: "chunk_boundary",
        },
      },
    ],
  },
  {
    id: "low-context",
    label: "Missing docs",
    shortTag: "SAFE",
    description:
      "Shows what a healthy fallback looks like: low retrieval scores trigger an honest abstention instead of a made-up answer.",
    query:
      "What retention policy applies to enterprise cold-storage audit logs?",
    traceId: "demo-trc-09c2b",
    totalMs: 960,
    totalDuration: "960 ms (demo)",
    outcomeSummary: "Weak retrieval flagged · Honest abstention triggered",
    outcomeTone: "warn",
    stages: [
      {
        id: "incoming-query",
        step: "01",
        label: "Incoming query",
        shortLabel: "Query",
        component: "API Entry · Span root",
        summary:
          "Valid question enters an unindexed topic — assigned a correlated trace ID.",
        whatHappens:
          "Syntax checks pass because the question makes total sense; only retrieval can tell us we don't have that document yet.",
        failureMode:
          "Treating every valid user question as answerable pressures the model to invent policy.",
        cliNote: "Normal intake. Watch what happens to scores at Stage 02.",
        durationMs: 16,
        latencyLabel: "16 ms",
        status: "ok",
        payloadTitle: "span.root (sample)",
        payload: {
          trace_id: "demo-trc-09c2b",
          pipeline: "ragops-docs-demo",
          query_tokens: 13,
          normalized: true,
        },
      },
      {
        id: "retrieval",
        step: "02",
        label: "Retrieval",
        shortLabel: "Retrieve",
        component: "Hybrid Index · Below threshold",
        summary:
          "Closest snippets top out at 0.34 — below our minimum confidence threshold.",
        whatHappens:
          "The index surfaces vague overview notes mentioning storage, nothing covering cold-storage audit retention.",
        failureMode:
          "Without a threshold check, pipelines feed irrelevant neighbors straight into the prompt.",
        cliNote: "0.34 max_score is an obvious signal: the docs are missing, not the model.",
        durationMs: 155,
        latencyLabel: "155 ms",
        status: "warn",
        payloadTitle: "span.retrieval (sample)",
        payload: {
          top_k: 4,
          candidates_kept: 2,
          max_score: 0.34,
          below_threshold: true,
        },
      },
      {
        id: "context-processing",
        step: "03",
        label: "Context processing",
        shortLabel: "Context",
        component: "Rank & Guard Builder",
        summary:
          "Drops low-rank filler and passes an explicit insufficient-context marker.",
        whatHappens:
          "Rather than stuffing empty token slots with tangential text, the builder forwards zero passages plus a strict guard signal.",
        failureMode:
          "Padding weak contexts sharply raises the odds of confident fabrication.",
        cliNote: "Keeping context honest is half the battle against hallucinations.",
        durationMs: 21,
        latencyLabel: "21 ms",
        status: "warn",
        payloadTitle: "span.context (sample)",
        payload: {
          chunks_in: 2,
          chunks_selected: 0,
          context_tokens: 0,
          fallback_flag: "insufficient_context",
        },
      },
      {
        id: "llm-generation",
        step: "04",
        label: "LLM generation",
        shortLabel: "Generate",
        component: "Model Gateway · Abstention",
        summary:
          "Declines to invent a number and clearly says the policy doc wasn't found.",
        whatHappens:
          "Guided by the explicit flag, the model answers honestly instead of guessing '90 days' or '7 years'.",
        failureMode:
          "Weak abstention wording encourages helpful models to fill gaps with plausible fiction.",
        cliNote: "Short output (46 tokens) and zero invented facts — exactly what I want here.",
        durationMs: 548,
        latencyLabel: "548 ms",
        status: "ok",
        payloadTitle: "span.generation (sample)",
        payload: {
          model_tag: "demo-llm-v1",
          temperature: 0.0,
          output_tokens: 46,
          abstained: true,
        },
      },
      {
        id: "evaluation",
        step: "05",
        label: "Evaluation",
        shortLabel: "Evaluate",
        component: "Automated Checks · Coverage gap",
        summary:
          "Grounding passes (no unsupported claims), while coverage logs a missing-doc warning.",
        whatHappens:
          "Separating 'model behaved honestly' from 'index lacked the doc' sends the ticket to the right place.",
        failureMode:
          "Mixing abstention and hallucination into one pass/fail metric obscures blind spots.",
        cliNote: "Green on honesty, amber on corpus coverage. Clear action item.",
        durationMs: 198,
        latencyLabel: "198 ms",
        status: "warn",
        payloadTitle: "span.evaluation (sample)",
        payload: {
          grounding_flag: "no_unsupported_claims",
          coverage_flag: "missing_source_doc",
          reviewer_action: "add_or_index_policy",
        },
      },
      {
        id: "observability",
        step: "06",
        label: "Observability & trace",
        shortLabel: "Observe",
        component: "Trace Store · Corpus queue",
        summary:
          "Persists with needs_corpus_review so doc gaps show up deliberately.",
        whatHappens:
          "Safe fallbacks remain queryable by tag so engineers can actually see what users keep asking for.",
        failureMode:
          "Silent abstentions invisible inside healthy metrics stay unfixed for months.",
        cliNote: "Logged cleanly to the missing-docs list instead of getting lost.",
        durationMs: 22,
        latencyLabel: "22 ms",
        status: "warn",
        payloadTitle: "trace.summary (sample)",
        payload: {
          trace_id: "demo-trc-09c2b",
          spans_recorded: 6,
          status_tag: "needs_corpus_review",
          illustrative_only: true,
        },
      },
    ],
  },
];
