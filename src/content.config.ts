import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { KATEGORI, BABAK } from './data/kategori';

const rujukan = defineCollection({
  loader: file('src/data/rujukan.json'),
  schema: z.object({
    penulis: z.string(),
    tajuk: z.string(),
    terbitan: z.string(),
    tahun: z.number().optional(),
    url: z.url().optional(),
    /** true only once the claim has been checked against the original source */
    disahkan: z.boolean(),
  }),
});

const semakan = z
  .object({
    status: z.enum(['draf', 'disemak']),
    oleh: z.string().trim().min(1).optional(),
    tarikh: z.coerce.date().optional(),
  })
  .refine((s) => s.status === 'draf' || (s.oleh && s.tarikh), {
    message: 'Kandungan berstatus "disemak" mesti mempunyai "oleh" dan "tarikh".',
  });

const topik = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/topik' }),
  schema: z.object({
    tajuk: z.string(),
    ringkasan: z.string(),
    kategori: z.enum(KATEGORI),
    dewasa: z.boolean().default(false),
    babak: z.array(z.enum(BABAK)).default([]),
    susunan: z.number(),
    amaranKandungan: z.string().optional(),
    rujukan: z.array(reference('rujukan')).default([]),
    semakan,
  }),
});

const kisah = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/kisah' }),
  schema: z.object({
    nombor: z.number().int().min(1).max(60),
    bahagian: z.number().int().min(1).max(12),
    tajuk: z.string().trim().min(1),
    ringkasan: z.string().trim().min(1),
    amaranKandungan: z.string().optional(),
    rujukan: z.array(reference('rujukan')).min(1),
    semakan,
  }),
});

export const collections = { rujukan, topik, kisah };
