import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.string(),
      thumbnail: image(),
      technologies: z.array(z.string()),
      liveUrl: z.string().url().optional(),
      githubUrl: z.string().url().optional(),
      featured: z.boolean().default(false),
      publishDate: z.coerce.date(),
      status: z.enum(['completed', 'in-progress', 'archived']).default('completed'),
      order: z.number().optional(),
    }),
});

export const collections = { projects };
