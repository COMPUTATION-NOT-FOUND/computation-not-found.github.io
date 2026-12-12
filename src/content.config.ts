import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    oneLiner: z.string(),
    // Engineering domain chunking: AI & ML Engineering | Software Engineering | Systems & Algorithms
    track: z.enum(["ai", "swe", "systems"]),
    // live: hosted live app; sandbox: interactive browser demo on the project page;
    // video: watch it; download: desktop release; code-only: source + report.
    status: z.enum(["live", "sandbox", "video", "download", "code-only", "soon"]),
    // Optional embedded interactive demo component rendered on the project page.
    interactiveDemo: z.enum(["ipd", "aed", "rpi", "hk"]).optional(),
    stack: z.array(z.string()),
    links: z
      .object({
        demo: z.string().url().optional(),
        code: z.string().url().optional(),
        hub: z.string().url().optional(),
        video: z.string().url().optional(),
        download: z.string().url().optional(),
        writeup: z.string().optional(),
        report: z.string().optional(),
      })
      .default({}),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // Single high-signal KPI shown on cards so cards stay scannable and uncluttered.
    headlineMetric: z.string().optional(),
    metrics: z.array(z.string()).default([]),
    credit: z.string().optional(),
    sleeps: z.boolean().default(false),
    stale: z.boolean().default(false),
    staleNote: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    live: z.string().url().optional(),
    repo: z.string().url().optional(),
    project: z.string().optional(),
  }),
});

export const collections = { projects, blog };
