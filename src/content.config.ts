import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      projectType: z.string(),
      services: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      year: z.string(),
      role: z.string(),
      kind: z.enum(["client", "concept"]).default("client"),
      featured: z.boolean().default(false),
      status: z.enum(["published", "draft"]).default("draft"),
      description: z.string(),
      features: z.array(z.string()).default([]),
      deliverables: z.array(z.string()).default([]),
      repoUrl: z.url().optional(),
      liveUrl: z.url().optional(),
      evidence: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string(),
          }),
        )
        .default([]),
      placeholderNotes: z.string().optional(),
    }),
});

export const collections = { work };
