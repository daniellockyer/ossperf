import { contributions } from "./contributions";

// Store the original post text and both WebP sizes in public/highlights/<id>[-small].webp.
export const highlights = [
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
  const item = contributions.find((c) => `${c.repo}#${c.prNumber}` === post.pr);
  if (!item) throw new Error(`Unknown highlight PR: ${post.pr}`);
  return { ...post, item, url: `https://x.com/daniellockyer/status/${post.id}` };
});
