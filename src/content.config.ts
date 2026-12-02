import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { STATUSES } from "./lib/status";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160), // one line for cards
    outcome: z.string().max(160), // one line for cards
    status: z.enum(STATUSES),
    role: z.string(),
    dates: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
    // Drafts show up in `npm run dev` but are left out of the production build.
    draft: z.boolean().default(false),
    repo: z.url().optional(),
    sources: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
  }),
});

export const collections = { projects };
