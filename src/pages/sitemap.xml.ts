import type { APIRoute } from "astro";
import { getProjects, getSiteStats } from "../lib/projects";

export const GET: APIRoute = () => {
  const stats = getSiteStats();
  const projects = getProjects();
  const fallbackDate = new Date().toISOString().slice(0, 10);
  const latestDate = stats.latestDate || fallbackDate;

  const projectUrls = projects
    .map(
      (project) => `  <url>
    <loc>https://ossperf.com${project.path}</loc>
    <lastmod>${project.latestDate || latestDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ossperf.com/</loc>
    <lastmod>${latestDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
${projectUrls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
