---
title: "Template: Eliminating Hot-Path Allocations in Request Instrumentation"
project: "Example Project"
repo: "owner/repo"
status: "draft"
date: 2026-12-14
summary: "A starter case-study template demonstrating how to document profiling methodology, root-cause analysis, benchmark results, and reproducible verification."
impact: "Template"
tags: ["profiling", "allocations", "microbenchmark"]
template: true
---

> **Template note:** Replace or delete `src/content/writeups/template-case-study.md` when publishing your first real write-up.

## Context

Briefly explain where the hot path runs, why it matters at scale, and what workload triggered the investigation.

## Profiling

Document the exact profiler, flags, and representative workload used to locate the bottleneck:

```bash
# Example profiling command
perf record -F 999 -g -- ./benchmark-harness
perf report --stdio --no-children | head -n 40
```

Call out the dominant functions, allocation sites, or cache misses observed in the profile.

## Root Cause & Change

Summarize why the original code was expensive and the minimal change that removes the overhead without altering semantics.

```diff
- const state = new WeakSet();
- state.add(item);
+ let completed = false;
```

## Benchmark Results

Report median, variance, and environment details (CPU, OS, runtime/compiler version) so results are reproducible.

| Benchmark | Before | After | Delta |
| --- | ---: | ---: | ---: |
| Hot path (ops/sec) | `—` | `—` | `—` |
| p99 latency | `—` | `—` | `—` |
| Heap allocations / req | `—` | `—` | `—` |

## Verification

Note the test suite, edge cases checked, and any follow-up work or upstream reviewer feedback.
