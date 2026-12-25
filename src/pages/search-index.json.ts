import { getCollection } from 'astro:content';
import { PROJECTS } from '../data/projects';
import { SITE } from '../data/site';

export async function GET() {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const items = [
    ...SITE.nav.map((nav) => ({
      group: '页面',
      title: nav.label,
      subtitle: nav.href,
      href: nav.href,
      keywords: `${nav.label} ${nav.href}`,
    })),
    ...posts.map((post) => ({
      group: '札记',
      title: post.data.title,
      subtitle: post.data.category,
      href: `/posts/${post.id}/`,
      keywords: `${post.data.description} ${post.data.tags.join(' ')}`,
    })),
    ...PROJECTS.map((proj) => ({
      group: '造物',
      title: proj.name,
      subtitle: proj.category,
      href: proj.repoUrl ?? '/projects/',
      external: Boolean(proj.repoUrl),
      keywords: `${proj.subtitle} ${proj.description} ${proj.stack.join(' ')}`,
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
