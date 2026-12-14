import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const writeups = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writeups" }),
  schema: z.object({
    title: z.string(),
    project: z.string(),
    repo: z.string(),
    prUrl: z.string().url().optional(),
    prNumber: z.number().int().optional(),
    status: z.enum(["merged", "open", "draft"]),
    date: z.coerce.date(),
    summary: z.string(),
    impact: z.string().optional(),
    tags: z.array(z.string()).default([]),
    template: z.boolean().default(false),
  }),
});

export const collections = { writeups };
