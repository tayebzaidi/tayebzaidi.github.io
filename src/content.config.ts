import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects. One file per project, in src/content/projects/.
 * The filename is the URL slug and the id that posts reference.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['active', 'paused', 'complete']).default('active'),
    started: z.coerce.date(),
    repo: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
    /**
     * Optional link to a project. Posts with one are log entries and appear on
     * that project's page; posts without one are standalone essays.
     *
     * reference() validates at build time: a slug that doesn't match a file in
     * src/content/projects/ fails the build instead of silently grouping
     * nothing.
     */
    project: reference('projects').optional(),
  }),
});

export const collections = { blog, projects };
