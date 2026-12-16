import type { CollectionEntry } from 'astro:content';

export function topikUrl(entry: CollectionEntry<'topik'>): string {
  return entry.data.dewasa ? `/dewasa/topik/${entry.id}/` : `/topik/${entry.id}/`;
}
