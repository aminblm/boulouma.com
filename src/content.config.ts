import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const locale = z.enum(['en', 'fr']).default('en');

/**
 * Long-form writing. Markdown for migrated pieces, MDX when a post needs
 * `Callout`, `Steps` or `Figure`.
 */
const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    lang: locale,
  }),
});

/** Things that were built, with a short case study attached. */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number().int(),
    stack: z.array(z.string()).default([]),
    status: z.enum(['shipped', 'in-progress', 'archived']).default('shipped'),
    repo: z.url().optional(),
    live: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    lang: locale,
  }),
});

export const collections = { writing, projects };
