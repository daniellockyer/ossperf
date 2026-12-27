import type { APIRoute } from "astro";
import { contributions, type Contribution } from "../data/contributions";
import { renderOgPng } from "../lib/og";
import { formatRepoCount, getSiteStats } from "../lib/projects";

const FEATURED_URLS = [
  "https://github.com/zlib-ng/zlib-ng/pull/2599",
  "https://github.com/nodejs/node/pull/68248",
  "https://github.com/open-telemetry/opentelemetry-js/pull/6516",
];

export const GET: APIRoute = () => {
  const stats = getSiteStats();

  const featured = FEATURED_URLS.map((url) =>
    contributions.find((c) => c.url === url),
  ).filter((item): item is Contribution => Boolean(item));

  const rows = featured.length >= 3 ? featured : contributions.slice(0, 3);

  const png = renderOgPng({
    titleLines: ["Open-source", "performance work."],
    summary: `${stats.totalCount} contributions · ${stats.mergedCount} merged · ${formatRepoCount(stats.repoCount)}`,
    rows,
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
