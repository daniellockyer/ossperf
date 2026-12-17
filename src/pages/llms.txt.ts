import type { APIRoute } from "astro";
import { contributions } from "../data/contributions";

export const GET: APIRoute = () => {
  const mergedCount = contributions.filter((c) => c.status === "merged").length;
  const openCount = contributions.filter((c) => c.status === "open").length;
  const repoCount = new Set(contributions.map((c) => c.repo)).size;
  const latestDate = contributions[0]?.date ?? "";

  const projectCounts = new Map<string, number>();
  for (const c of contributions) {
    projectCounts.set(c.project, (projectCounts.get(c.project) ?? 0) + 1);
  }
  const projectSummary = Array.from(projectCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => `- **${name}**: ${count} PRs`)
    .join("\n");

  const highlights = [
    "https://github.com/nodejs/node/pull/68248",
    "https://github.com/gitgitgadget/git/pull/2367",
    "https://github.com/llvm/llvm-project/pull/251999",
    "https://github.com/open-telemetry/opentelemetry-js/pull/6516",
    "https://github.com/open-telemetry/opentelemetry-js/pull/7433",
    "https://github.com/open-telemetry/opentelemetry-js/pull/7354",
    "https://github.com/open-telemetry/opentelemetry-js-contrib/pull/3998",
    "https://github.com/TryGhost/Ghost/pull/20470",
    "https://github.com/TryGhost/Ghost/pull/13645",
    "https://github.com/antiwork/gumroad/pull/398",
  ]
    .map((url) => contributions.find((c) => c.url === url))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => `- [${c.repo}#${c.prNumber}](${c.url}) (${c.status}): **${c.win}** — ${c.title}`)
    .join("\n");

  const body = `# ossperf.com

> Open-source performance engineering contributions and benchmarked wins by Daniel Lockyer.

ossperf.com is a running ledger of upstream pull requests focused on CPU profiling, hot-path optimization, memory/allocation reduction, SQL/N+1 elimination, bundle size, and CI/build speed across major open-source runtimes, compilers, and web applications.

- **Author:** Daniel Lockyer (https://daniellockyer.com, https://github.com/daniellockyer, https://x.com/daniellockyer)
- **Tracked contributions:** ${contributions.length} PRs (${mergedCount} merged, ${openCount} open) across ${repoCount} repositories
- **Last updated:** ${latestDate}

## Breakdown by Project

${projectSummary}

## Selected Headline Wins

${highlights}

## Machine-Readable Resources

- [Full contribution ledger (Markdown)](https://ossperf.com/llms-full.txt): All ${contributions.length} contributions with dates, statuses, repos, titles, and benchmark wins.
- [Structured JSON dataset](https://ossperf.com/contributions.json): Complete dataset of all ${contributions.length} contributions in JSON format.
- [RSS Feed](https://ossperf.com/rss.xml): RSS 2.0 feed of performance contributions.
- [Website](https://ossperf.com/): Interactive, filterable HTML view.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
