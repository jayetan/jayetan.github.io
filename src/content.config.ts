import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const galleryImage = z.object({
  src: z.string().startsWith('/'),
  alt: z.string().min(1),
  caption: z.string().min(1).optional(),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string().max(200),
      description: z.string().max(200),
      order: z.number().int(),
      tags: z.array(z.string()).min(2).max(5),
      status: z.string(),
      cover: z.string().startsWith('/').optional(),
      coverAlt: z.string().min(1).optional(),
      coverCaption: z.string().min(1).optional(),
      gallery: z.array(galleryImage).max(8).optional(),
    })
    .superRefine((data, ctx) => {
      if (data.cover && !data.coverAlt) {
        ctx.addIssue({
          code: 'custom',
          path: ['coverAlt'],
          message: 'coverAlt is required when a cover image is set.',
        });
      }
      if (data.coverCaption && !data.cover) {
        ctx.addIssue({
          code: 'custom',
          path: ['coverCaption'],
          message: 'coverCaption requires a cover image.',
        });
      }
    }),
});

export const collections = { work };
