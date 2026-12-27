import { contributions, type Contribution } from "../data/contributions";

interface StatusCounts {
  mergedCount: number;
  openCount: number;
  closedCount: number;
}

function countStatuses(items: Contribution[]): StatusCounts {
  return {
    mergedCount: items.filter((c) => c.status === "merged").length,
    openCount: items.filter((c) => c.status === "open").length,
    closedCount: items.filter((c) => c.status === "closed").length,
  };
}

export interface ProjectInfo extends StatusCounts {
  name: string;
  slug: string;
  path: string;
  ogImagePath: string;
  contributions: Contribution[];
  count: number;
  reviewLabel: string;
  reviewShort: string;
  repoCount: number;
  repos: string[];
  latestDate: string;
}

export interface SiteStats extends StatusCounts {
  totalCount: number;
  repoCount: number;
  latestDate: string;
}

export function slugifyProject(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatRepoCount(count: number): string {
  return `${count} ${count === 1 ? "repository" : "repositories"}`;
}

export function getSiteStats(): SiteStats {
  const repoCount = new Set(contributions.map((c) => c.repo)).size;
  const latestDate = contributions[0]?.date ?? "";

  return {
    totalCount: contributions.length,
    ...countStatuses(contributions),
    repoCount,
    latestDate,
  };
}

export function getProjects(): ProjectInfo[] {
  const grouped = new Map<string, Contribution[]>();
  for (const item of contributions) {
    const list = grouped.get(item.project);
    if (list) {
      list.push(item);
    } else {
      grouped.set(item.project, [item]);
    }
  }

  return Array.from(grouped.entries())
    .sort((a, b) => b[1].length - a[1].length)
    .map(([name, items]) => {
      const slug = slugifyProject(name);
      const repos = Array.from(new Set(items.map((c) => c.repo)));
      const gerrit = items.every((c) => c.gerritRepoUrl);
      const plural = items.length === 1 ? "" : "s";
      return {
        name,
        slug,
        path: `/${slug}/`,
        ogImagePath: `/og/${slug}.png`,
        contributions: items,
        count: items.length,
        reviewLabel: (gerrit ? "changelist" : "pull request") + plural,
        reviewShort: (gerrit ? "CL" : "PR") + plural,
        ...countStatuses(items),
        repoCount: repos.length,
        repos,
        latestDate: items[0]?.date ?? "",
      };
    });
}

export function getProjectBySlug(slug: string): ProjectInfo | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function buildPersonSchema(projectNames: string[]) {
  return {
    "@type": "Person",
    "@id": "https://daniellockyer.com/#person",
    name: "Daniel Lockyer",
    url: "https://daniellockyer.com",
    sameAs: [
      "https://daniellockyer.com",
      "https://github.com/daniellockyer",
      "https://github.com/sponsors/daniellockyer",
      "https://x.com/daniellockyer",
    ],
    jobTitle: "Performance Engineer",
    knowsAbout: [
      "Performance Engineering",
      "Open-Source Software",
      ...projectNames,
      "CPU Profiling",
      "Benchmarking",
    ],
  };
}
