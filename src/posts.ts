import { getCollection } from 'astro:content';

export const siteTitle = '~/n8m.us';
export const siteDescription = 'Rust, systems, infrastructure, and benchmarks.';

function postDate(id: string) {
  const date = new Date(id.slice(0, 10));
  if (id[10] !== '-' || !date.toJSON()?.startsWith(id.slice(0, 10))) {
    throw new Error(`${id}: post filename must start with YYYY-MM-DD-`);
  }
  return date;
}

export async function getPosts() {
  const posts = await getCollection('posts');
  return posts
    .map((post) => ({ ...post, date: postDate(post.id) }))
    .sort((a, b) => b.date.valueOf() - a.date.valueOf() || b.id.localeCompare(a.id));
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}
