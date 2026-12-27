import type { APIRoute } from "astro";
import { contributions, reviewRef } from "../data/contributions";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = () => {
  const latestDate = contributions[0]?.date
    ? new Date(`${contributions[0].date}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const items = contributions
    .map((c) => {
      const pubDate = new Date(`${c.date}T00:00:00Z`).toUTCString();
      const title = escapeXml(`${c.win} — ${c.title}`);
      const description = escapeXml(
        `${c.project} (${reviewRef(c)}, ${c.status}): ${c.win}. ${c.title}`,
      );
      const link = escapeXml(c.url);
      return `    <item>
      <title>${title}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(c.project)}</category>
      <description>${description}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ossperf.com — Open-Source Performance Contributions</title>
    <link>https://ossperf.com/</link>
    <description>Benchmarked open-source performance patches and hot-path wins by Daniel Lockyer across OpenTelemetry, Node.js, LLVM, Git, Ghost, Gumroad, and more.</description>
    <language>en-us</language>
    <lastBuildDate>${latestDate}</lastBuildDate>
    <atom:link href="https://ossperf.com/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
