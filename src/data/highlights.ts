import { contributions } from "./contributions";
import { getProjectBySlug } from "../lib/projects";

// Store the original post text and both WebP sizes in public/highlights/<id>[-small].webp.
export const highlights = [
  {
    id: "2136829902032936991",
    date: "2026-12-26",
    projectSlug: "kubernetes",
    alt: "24 Kubernetes ecosystem benchmarks: 12 upstream PRs for the API server and CSI drivers, plus 12 planned changes across Kubernetes, etcd and cloud-provider-azure.",
    text: `Today's targets (waiting on PR reviews for others):

- Kubernetes, specifically bottlenecks for the cluster limits
- etcd throughput and recovery
- AWS/Azure CSI drivers for K8s (attaching, detaching, stats)

This is way too much fun 🤩`,
  },
  {
    id: "2136765499019063668",
    date: "2026-12-26",
    pr: "nodejs/node#68535",
    alt: "Node.js gzipSync throughput rose 2.2% to 13.1% across six inputs on Linux x64.",
    text: `gzip compression in Node.js is now even faster!

Up to 13.1% on x64 by enabling two optimizations via build flags in zlib:

- React DOM: +13.1%
- Bootstrap CSS: +10.9%
- Node.js docs: +10.9%

2 line change 🤠`,
  },
  {
    id: "2136446012373819559",
    date: "2026-12-25",
    projectSlug: "github-linguist",
    alt: "Eight GitHub Linguist pull requests covering generated files, language classification and filename extensions.",
    text: `Opened 8 performance PRs on the github-linguist/linguist repo, which GitHub uses for language detection in files

Some pretty incredible improvements in here, I'll share specifics when they get merged

Happy Christmas! 🎄`,
  },
  {
    id: "2135785757575131289",
    date: "2026-12-23",
    pr: "gitgitgadget/git#2389",
    alt: "git grep -v -c runtime fell from 143.18 ms to 131.97 ms on the Git source tree.",
    text: `git grep is now ~7.8% faster!

I reduced execution time for inverted searches in git grep by replacing a byte-by-byte loop with memchr(), allowing libc to check multiple bytes in parallel using SIMD`,
  },
  {
    id: "2135663690586394914",
    date: "2026-12-23",
    pr: "zlib-ng/zlib-ng#2599",
    alt: "Z_RLE compression time saved across eight files, from 1.4% to 18.4%.",
    text: `~18.4% faster RLE compression in zlib-ng (up to 42% on synthetic benchmarks) 🚀

I found a small change to avoid unnecessary work when detecting repeated bytes in the DEFLATE algorithm

zlib-ng is used in .NET, OpenCV, and Rust's flate2 crate`,
  },
  {
    id: "2135015935245266987",
    date: "2026-12-21",
    pr: "gitgitgadget/git#2377",
    alt: "One space. Infinite loop. A final space without a newline can hang git grep -W.",
    text: `I found an infinite loop bug in Git!

A trailing space on the last line will cause \`git grep -W\` to hang forever

My fix has been accepted upstream ✅`,
  },
  {
    id: "2134753905057968536",
    date: "2026-12-20",
    pr: "nodejs/node#68248",
    alt: "Node.js sync compression benchmarks before and after reusing native handles.",
    text: `I got my first ever PR merged into Node.js core!

+123% ops/s for sync compression (deflateSync)
+321% ops/s for sync decompression (inflateSync)

🚀`,
  },
  {
    id: "2134257405416620361",
    date: "2026-12-19",
    pr: "gitgitgadget/git#2367",
    alt: "Comparing 16 bytes at once reduced Git packing time by 17.2%.",
    text: `PR #2 merged into Git ✅

~17.2% faster pack-objects by switching from 1 byte to 16 byte SIMD compares for deltas`,
  },
  {
    id: "2133584502974763344",
    date: "2026-12-17",
    pr: "gitgitgadget/git#2369",
    alt: "Diff removing a redundant offset_to_pack_pos call from pack-bitmap.c.",
    text: `I got my first ever perf fix into an upcoming release of Git!

TLDR: ~4.4% faster pack-objects by deleting one line

You've likely never run pack-objects manually before, but it's called within git clone/push/fetch/pull/gc/repack/bundle, so pretty important

Let's gooo 🚀`,
  },
].map((post) => {
  const url = `https://x.com/daniellockyer/status/${post.id}`;
  if (post.projectSlug) {
    const project = getProjectBySlug(post.projectSlug);
    if (!project) throw new Error(`Unknown highlight project: ${post.projectSlug}`);
    return { ...post, url, project: project.name, label: project.name, href: `${project.path}#contrib-list` };
  }
  const item = contributions.find((c) => `${c.repo}#${c.prNumber}` === post.pr);
  if (!item) throw new Error(`Unknown highlight PR: ${post.pr}`);
  return { ...post, url, project: item.project, label: `${item.project} #${item.prNumber}`, href: item.url };
});
