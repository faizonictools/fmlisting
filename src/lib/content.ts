import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

export const reader = createReader(process.cwd(), keystaticConfig);

export type Listing = Awaited<ReturnType<typeof reader.collections.listings.all>>[number];
export type Post = Awaited<ReturnType<typeof reader.collections.posts.all>>[number];
export type Category = Awaited<ReturnType<typeof reader.collections.categories.all>>[number];
export type Country = Awaited<ReturnType<typeof reader.collections.countries.all>>[number];

export async function getCategories(): Promise<Category[]> {
  const all = await reader.collections.categories.all();
  return all
    .filter(c => c.entry.status === 'live')
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));
}

export async function getCountries(): Promise<Country[]> {
  const all = await reader.collections.countries.all();
  return all
    .filter(c => c.entry.status === 'live')
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));
}

export async function getListings(): Promise<Listing[]> {
  const all = await reader.collections.listings.all();
  return all
    .filter(l => l.entry.status === 'approved')
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));
}

export async function getPosts(): Promise<Post[]> {
  const all = await reader.collections.posts.all();
  return all
    .filter(p => p.entry.status === 'approved')
    .sort((a, b) => (a.entry.featured === b.entry.featured ? 0 : a.entry.featured ? -1 : 1));
}

export function categoryName(categories: Category[], slug: string | null): string {
  return categories.find(c => c.slug === slug)?.entry.name ?? '';
}

export function searchText(...parts: (string | null | undefined)[]): string {
  return parts
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
