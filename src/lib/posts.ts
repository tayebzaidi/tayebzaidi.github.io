import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * All blog posts, newest first.
 *
 * Drafts are visible while running `astro dev` so you can preview them, and
 * are dropped from any production build (and therefore from the sitemap, the
 * blog index, and the RSS feed).
 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) =>
    import.meta.env.PROD ? data.draft !== true : true,
  );

  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Render a post date as e.g. "12 March 2026". */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Machine-readable date for <time datetime="..."> */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
