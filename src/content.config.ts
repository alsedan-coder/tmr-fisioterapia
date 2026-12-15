import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts do blog: um arquivo .md por post em src/content/blog.
// O Sveltia CMS vai escrever neste mesmo formato quando o blog for ligado.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Coluna', 'Esporte', 'VIVA 50+', 'Movimento']),
    author: z.string().default('Thiago Rodriguez'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { blog };
