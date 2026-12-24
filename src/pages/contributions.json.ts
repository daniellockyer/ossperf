import type { APIRoute } from "astro";
import { contributions } from "../data/contributions";
import { getSiteStats } from "../lib/projects";

export const GET: APIRoute = () => {
  const { mergedCount, openCount, closedCount, repoCount } = getSiteStats();
  const projects = Array.from(new Set(contributions.map((c) => c.project)));

  const payload = {
    site: "https://ossperf.com",
    author: {
      name: "Daniel Lockyer",
      url: "https://daniellockyer.com",
      github: "https://github.com/daniellockyer",
      x: "https://x.com/daniellockyer",
    },
    updatedAt: contributions[0]?.date ?? null,
    summary: {
      total: contributions.length,
      merged: mergedCount,
      open: openCount,
      closed: closedCount,
      repositories: repoCount,
      projects,
    },
    contributions,
  };

  return new Response(JSON.stringify(payload, null, 2) + "\n", {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
