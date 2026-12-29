import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const results = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/results' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['고등부 성과', '중등부 성과', '입시·합격', '커리큘럼·모집']),
    school: z.string(),
    grade: z.string(),
    subject: z.string(),
    publishedDate: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()),
    keyPrograms: z.array(z.string()),
    featured: z.boolean().default(true),
    order: z.number().default(99),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    blogUrl: z.string().url().optional(),
  }),
});

export const collections = { results };
