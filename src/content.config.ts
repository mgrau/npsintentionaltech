// Content collections: the editable data behind the site.
// Lists live in src/data/*.yaml.

import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string().url() });

const goals = defineCollection({
  loader: file('src/data/goals.yaml'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    ask: z.string(),
    exception: z.string().optional(),
    why: z.string(),
    precedents: z.array(link).default([]),
  }),
});

const events = defineCollection({
  loader: file('src/data/events.yaml'),
  schema: z.object({
    title: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'),
    time: z.string(),
    place: z.string(),
    address: z.string().optional(),
    mapUrl: z.string().url().optional(),
    summary: z.string(),
    link: z.object({ label: z.string(), url: z.string() }).optional(),
  }),
});

const reading = defineCollection({
  loader: file('src/data/reading.yaml'),
  schema: z.object({
    order: z.number(),
    section: z.enum(['book', 'research', 'systems', 'groups']),
    title: z.string(),
    url: z.string().url(),
    source: z.string(),
    note: z.string().optional(),
    book: z.boolean().default(false),
  }),
});

export const collections = { goals, events, reading };
