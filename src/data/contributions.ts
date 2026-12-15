export type ContributionStatus = "merged" | "open";

export interface Contribution {
  /** Short project name used for filtering (e.g. "Node.js", "LLVM", "OpenTelemetry"). */
  project: string;
  /** Full GitHub repository in owner/name format. */
  repo: string;
  /** Pull request number. */
  prNumber: number;
  /** Pull request title or concise description. */
  title: string;
  /** Link to the upstream pull request. */
  url: string;
  /** Headline benchmark win reported in the PR. */
  win: string;
  /** Current upstream PR status. */
  status: ContributionStatus;
  /** ISO date string (YYYY-MM-DD). */
  date: string;
}

/**
 * Add new performance contributions here (newest first).
 */
export const contributions: Contribution[] = [
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 4007,
    title: "perf(instrumentation-undici): avoid per-request allocations and use performance.now()",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/4007",
    win: "+11.9% to +27.4% ops/s",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 4004,
    title: "perf(instrumentation-undici): optimize URL and query string redaction",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/4004",
    win: "+29.9% lifecycle / 2.37× redaction",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "Amaro",
    repo: "nodejs/amaro",
    prNumber: 543,
    title: "perf: skip UTF-16 offset walk in tokenize for ASCII input",
    url: "https://github.com/nodejs/amaro/pull/543",
    win: "−7.6% to −11.1% latency",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "Node.js",
    repo: "nodejs/node",
    prNumber: 68248,
    title: "zlib: reuse native handles in sync convenience calls",
    url: "https://github.com/nodejs/node/pull/68248",
    win: "4.21× inflateSync / 2.23× deflateSync",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "LLVM",
    repo: "llvm/llvm-project",
    prNumber: 251999,
    title: "[LiveDebugValues] Optimize register def and regmask clobbering in InstrRefBasedLDV",
    url: "https://github.com/llvm/llvm-project/pull/251999",
    win: "−2.15% retired instructions",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "LLVM",
    repo: "llvm/llvm-project",
    prNumber: 251998,
    title: "[IR] Cache per-pass dead passes and analysis impls in FPPassManager",
    url: "https://github.com/llvm/llvm-project/pull/251998",
    win: "−1.06% retired instructions",
    status: "open",
    date: "2026-12-13",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 3998,
    title: "perf(instrumentation-express): run layer handlers with context.with instead of context.bind",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/3998",
    win: "+13.4% Express req/s",
    status: "merged",
    date: "2026-12-12",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js-contrib",
    prNumber: 3997,
    title: "perf(instrumentation-pino): optimize otelMixin hot path",
    url: "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/3997",
    win: "+34.1% ops/s",
    status: "open",
    date: "2026-12-12",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js",
    prNumber: 7470,
    title: "perf(instrumentation-http): use performance.now() instead of hrTime() for metric duration",
    url: "https://github.com/open-telemetry/opentelemetry-js/pull/7470",
    win: "+6.7% to +7.4% ops/s",
    status: "merged",
    date: "2026-12-12",
  },
  {
    project: "OpenTelemetry",
    repo: "open-telemetry/opentelemetry-js",
    prNumber: 7469,
    title: "perf(instrumentation-http): replace _spanNotEnded WeakSet with local spanEnded flag",
    url: "https://github.com/open-telemetry/opentelemetry-js/pull/7469",
    win: "+4.5% to +9.2% ops/s",
    status: "merged",
    date: "2026-12-12",
  },
];
