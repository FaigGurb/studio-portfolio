import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A string in both languages. Azerbaijani may be omitted; English is then shown. */
const loc = z.object({ en: z.string(), az: z.string().optional() });
const locList = z.object({ en: z.array(z.string()), az: z.array(z.string()).optional() });

export const statuses = [
  'commercial',
  'personal',
  'internal',
  'concept',
  'prototype',
  'experiment',
  'demo',
  'in-development',
] as const;

export const disciplines = [
  'software',
  'web',
  'mobile',
  'ai',
  'games',
  'unity',
  'xr',
  'interactive',
  'brand',
  'creative-tech',
  'training',
] as const;

/**
 * Projects. One YAML file per project in src/content/projects/.
 * Every case-study section is optional: a missing section is not rendered.
 * See docs/CONTENT-GUIDE.md for a template.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      /** false = kept in the repo but not built into the site */
      published: z.boolean().default(true),
      /** Higher numbers appear first. */
      order: z.number().default(0),
      featured: z.boolean().default(false),
      status: z.enum(statuses),
      year: z.union([z.number(), z.string()]),
      title: loc,
      summary: loc,
      /** Only fill if the client relationship is real and may be named publicly. */
      client: loc.optional(),
      role: loc.optional(),
      /** Mandatory note shown under the title, e.g. "Not affiliated with…" */
      disclaimer: loc.optional(),
      disciplines: z.array(z.enum(disciplines)).min(1),
      technologies: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: loc.optional(),
      /** Accent colour used on the card when there is no cover. */
      tint: z.string().optional(),
      links: z
        .object({
          live: z.url().optional(),
          demo: z.url().optional(),
          repo: z.url().optional(),
          video: z.url().optional(),
        })
        .default({}),
      /** Name of a Lab demo in src/components/lab/, rendered inline. */
      labDemo: z.string().optional(),
      sections: z
        .object({
          overview: loc.optional(),
          challenge: loc.optional(),
          objectives: locList.optional(),
          solution: loc.optional(),
          design: loc.optional(),
          ux: loc.optional(),
          architecture: loc.optional(),
          implementation: loc.optional(),
          demos: loc.optional(),
          /** Only verified outcomes. Never estimates presented as results. */
          results: loc.optional(),
        })
        .default({}),
      media: z
        .array(
          z.object({
            src: image(),
            alt: loc,
            caption: loc.optional(),
          }),
        )
        .default([]),
      /** Videos served from public/ (e.g. /media/moka/film.mp4). Only footage that is ours. */
      videos: z
        .array(z.object({ src: z.string(), poster: z.string().optional(), title: loc, caption: loc.optional(), ratio: z.string().default('16 / 9') }))
        .default([]),
      /** Facts shown in the side panel, e.g. { label: {en:'Languages'}, value: {en:'AZ · EN · RU'} } */
      facts: z.array(z.object({ label: loc, value: loc })).default([]),
    }),
});

/** Journal articles. Markdown, one folder per language: insights/en, insights/az. */
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Same value in both languages so translations can be linked. */
    translationKey: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, insights };
