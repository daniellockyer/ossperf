export type ContributionStatus = "merged" | "open";

export interface Contribution {
  /** Short project group name used for filtering (e.g. "Node.js", "LLVM", "OpenTelemetry"). */
  project: string;
  /** Full GitHub repository in owner/name format. */
  repo: string;
  /** Pull request number. */
  prNumber: number;
  /** Pull request title or concise description of the optimization. */
  title: string;
  /** Link to the upstream pull request. */
  url: string;
  /** Current upstream PR status. */
  status: ContributionStatus;
  /** ISO date string (YYYY-MM-DD). */
  date: string;
  /** Optional short headline metric, e.g. "-38% allocs" or "1.9x faster". */
  impact?: string;
  /** Optional slug matching a file in src/content/writeups/<slug>.md. */
  writeupSlug?: string;
}

/**
 * Add new performance contributions here.
 * Entries are rendered in the order listed (newest first recommended).
 */
export const contributions: Contribution[] = [
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 4007,
    title: "perf(instrumentation-undici): avoid per-request allocations and use performance.now()",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/4007",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 4004,
    title: "perf(instrumentation-undici): optimize URL and query string redaction",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/4004",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "Amaro",
    repo: "nodejs/amaro",
    prNumber: 543,
    title: "perf: skip UTF-16 offset walk in tokenize for ASCII input",
    url: "https://github.com/nodejs/amaro/pull/543",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "Node.js",
    repo: "nodejs/node",
    prNumber: 68248,
    title: "zlib: reuse native handles in sync convenience calls",
    url: "https://github.com/nodejs/node/pull/68248",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "LLVM",
    repo: "llvm/llvm-project",
    prNumber: 251999,
    title: "[LiveDebugValues] Optimize register def and regmask clobbering in InstrRefBasedLDV",
    url: "https://github.com/llvm/llvm-project/pull/251999",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "LLVM",
    repo: "llvm/llvm-project",
    prNumber: 251998,
    title: "[IR] Cache per-pass dead passes and analysis impls in FPPassManager",
    url: "https://github.com/llvm/llvm-project/pull/251998",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 3998,
    title: "perf(instrumentation-express): run layer handlers with context.with instead of context.bind",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/3998",
    status: "merged",
    date: "2026-12-12",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 3997,
    title: "perf(instrumentation-pino): optimize otelMixin hot path",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/3997",
    status: "open",
    date: "2026-12-12",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js",
    prNumber: 7470,
    title: "perf(instrumentation-http): use performance.now() instead of hrTime() for metric duration",
    url: "https://github.com/open-telemetry/opentelemetry-js/pull/7470",
    status: "merged",
    date: "2026-12-12",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js",
    prNumber: 7469,
    title: "perf(instrumentation-http): replace _spanNotEnded WeakSet with local spanEnded flag",
    url: "https://github.com/open-telemetry/opentelemetry-js/pull/7469",
    status: "merged",
    date: "2026-12-12",
  },
];
