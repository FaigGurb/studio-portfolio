import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Published projects, highest `order` first. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.data.published);
  return all.sort((a, b) => b.data.order - a.data.order);
}

export async function getInsights(locale: 'en' | 'az') {
  const all = await getCollection('insights', (e) => !e.data.draft && e.id.startsWith(`${locale}/`));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const slugOf = (id: string) => id.replace(/^(en|az)\//, '').replace(/\.(md|ya?ml)$/, '');

/** Rough reading time in minutes. */
export function readingTime(body = ''): number {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}
