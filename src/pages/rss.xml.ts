import rss from '@astrojs/rss';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import { SITE } from '../data/site';
import { getPosts } from '../lib/posts';

const parser = new MarkdownIt({ html: false, linkify: true });

export async function GET(context: { site?: URL }) {
  const posts = await getPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    stylesheet: '/rss.xsl',
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/posts/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
      content: sanitizeHtml(parser.render(post.body ?? ''), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
      }),
    })),
    customData:
      '<language>zh-cn</language><atom:link href="https://lumiacgn.github.io/rss.xml" rel="self" type="application/rss+xml"/>',
  });
}
