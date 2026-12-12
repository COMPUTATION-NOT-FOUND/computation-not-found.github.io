import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    oneLiner: z.string(),
    // live: a demo you can open now; video: watch it; download: a release to install;
    // code-only: read the code; soon: the demo is being deployed.
    status: z.enum(["live", "video", "download", "code-only", "soon"]),
    stack: z.array(z.string()),
    links: z
      .object({
        demo: z.string().url().optional(),
        code: z.string().url().optional(),
        video: z.string().url().optional(),
        download: z.string().url().optional(),
        writeup: z.string().optional(),
        // Path to a PDF report under public/, e.g. /reports/name.pdf.
        report: z.string().optional(),
      })
      .default({}),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    metrics: z.array(z.string()).default([]),
    // Shown under the title, e.g. "Team project with ...".
    credit: z.string().optional(),
    // Free tiers sleep: show "may take ~30 s to wake up" next to the demo link.
    sleeps: z.boolean().default(false),
    // Older work released as is: shows a Stale badge and a notice on the page.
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
