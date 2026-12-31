import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export function getPostSlug(post: PostEntry): string {
  return post.id.replace(/\.md$/, '');
}

export function getPostUrl(post: PostEntry): string {
  return `/posts/${getPostSlug(post)}/`;
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function estimateReadingTime(body: string): number {
  const clean = body.replace(/```[\s\S]*?```/g, ' ').replace(/\s+/g, '');
  const minutes = Math.max(1, Math.ceil(clean.length / 400));
  return minutes;
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    const aPin = a.data.badge === 'PIN' ? 1 : 0;
    const bPin = b.data.badge === 'PIN' ? 1 : 0;
    if (aPin !== bPin) return bPin - aPin;
    return b.data.pubDate.getTime() - a.data.pubDate.getTime();
  });
}

export function getTagCounts(posts: PostEntry[]): Array<{ tag: string; count: number }> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
