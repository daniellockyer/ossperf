import type { APIRoute, GetStaticPaths } from "astro";
import { renderOgPng } from "../../lib/og";
import {
  formatRepoCount,
  getProjects,
  type ProjectInfo,
} from "../../lib/projects";

export const getStaticPaths: GetStaticPaths = () =>
  getProjects().map((project) => ({
    params: { project: project.slug },
    props: { project },
  }));

export const GET: APIRoute = ({ props }) => {
  const { project } = props as { project: ProjectInfo };

  const png = renderOgPng({
    titleLines: [project.name, "performance work."],
    summary: `${project.count} ${project.count === 1 ? "PR" : "PRs"} · ${project.mergedCount} merged · ${formatRepoCount(project.repoCount)}`,
    rows: project.contributions.slice(0, 3),
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
