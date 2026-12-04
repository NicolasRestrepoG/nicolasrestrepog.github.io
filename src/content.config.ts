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
    // Shown in the header's Code field when there is no repo link (e.g. "Public").
    code: z.string().optional(),
    // Metrics strip under the header. `text` renders the value as words instead of a big number.
    metrics: z
      .array(z.object({ value: z.string(), label: z.string(), note: z.string().optional(), text: z.boolean().optional() }))
      .optional(),
    sources: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
  }),
});

export const collections = { projects };
