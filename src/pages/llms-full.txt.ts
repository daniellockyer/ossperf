import type { APIRoute } from "astro";
import { contributions } from "../data/contributions";

export const GET: APIRoute = () => {
  const mergedCount = contributions.filter((c) => c.status === "merged").length;
  const openCount = contributions.filter((c) => c.status === "open").length;
  const repoCount = new Set(contributions.map((c) => c.repo)).size;
  const latestDate = contributions[0]?.date ?? "";

  const lines = contributions.map(
    (c) =>
      `- **${c.date}** | **${c.project}** | [${c.repo}#${c.prNumber}](${c.url}) | \`${c.status}\` | **${c.win}** — ${c.title}`,
  );

  const body = `# ossperf.com — Full Contribution Ledger

> Open-source performance contributions and benchmarked wins by Daniel Lockyer.

- **Website:** https://ossperf.com/
- **Author:** Daniel Lockyer (https://daniellockyer.com | https://github.com/daniellockyer | https://x.com/daniellockyer)
- **Summary:** ${contributions.length} PRs (${mergedCount} merged, ${openCount} open) across ${repoCount} repositories
- **Last updated:** ${latestDate}

## All Contributions (Newest First)

${lines.join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
