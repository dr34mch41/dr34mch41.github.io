import rss from '@astrojs/rss';
import site from '../data/site.json';
import { getPublishedPosts, getPostUrl } from '../utils/posts';

export async function GET(context) {
  const posts = await getPublishedPosts();
  return rss({
    title: site.title,
    description: `${site.title} — ${site.subtitle}`,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description || post.data.title,
      link: getPostUrl(post),
      categories: post.data.tags,
    })),
    customData: '<language>zh-CN</language>',
  });
}
