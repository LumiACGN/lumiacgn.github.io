import rss from '@astrojs/rss';
import { SITE } from '../data/site';
import { getPosts } from '../lib/posts';

export async function GET(context: { site?: URL }) {
  const posts = await getPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/posts/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>zh-cn</language>',
  });
}
