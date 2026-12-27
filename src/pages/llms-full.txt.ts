import type { APIRoute } from "astro";
import { contributions, reviewRef } from "../data/contributions";
import { getSiteStats } from "../lib/projects";

export const GET: APIRoute = () => {
  const { mergedCount, openCount, closedCount, repoCount, latestDate } = getSiteStats();

  const lines = contributions.map(
    (c) =>
      `- **${c.date}** | **${c.project}** | [${reviewRef(c)}](${c.url}) | \`${c.status}\` | **${c.win}** — ${c.title}`,
  );

  const body = `# ossperf.com — Full Contribution Ledger

> Open-source performance contributions and benchmarked wins by Daniel Lockyer.

- **Website:** https://ossperf.com/
- **Author:** Daniel Lockyer (https://daniellockyer.com | https://github.com/daniellockyer | https://x.com/daniellockyer)
- **Summary:** ${contributions.length} contributions (${mergedCount} merged, ${openCount} open, ${closedCount} closed without merging) across ${repoCount} repositories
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
