import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['系统与桌面', '后端工程', '前端与工具', 'AI 工程', '站点指南']),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    placeholder: z.boolean().default(true),
    readingMinutes: z.number().default(5),
  }),
});

export const collections = { posts };
