import { PROJECTS } from '../data/projects';
import { SITE } from '../data/site';
import { getNotes, getPosts } from '../lib/posts';

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```\w*\s*/g, ' ').replace(/```/g, ' '))
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[>*_~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 3000);
}

export async function GET() {
  const [posts, notes] = await Promise.all([getPosts(), getNotes()]);

  const items = [
    ...SITE.nav.map((nav) => ({
      group: '页面',
      title: nav.label,
      subtitle: nav.href,
      href: nav.href,
      keywords: `${nav.label} ${nav.href}`,
      body: '',
    })),
    {
      group: '页面',
      title: '全部标签',
      subtitle: '/tags/',
      href: '/tags/',
      keywords: 'tags 标签 归档',
      body: '',
    },
    ...posts.map((post) => ({
      group: '博客',
      title: post.data.title,
      subtitle: post.data.category,
      href: `/posts/${post.id}/`,
      keywords: `${post.data.description} ${post.data.tags.join(' ')}`,
      body: stripMarkdown(post.body ?? ''),
    })),
    ...notes.map((note) => ({
      group: '笔记',
      title: note.data.title,
      subtitle: `${note.data.category} · ${note.data.lang}`,
      href: `/notes/#${note.id}`,
      keywords: `${note.data.summary} ${note.data.lang}`,
      body: stripMarkdown(note.body ?? ''),
    })),
    ...PROJECTS.map((proj) => ({
      group: '项目',
      title: proj.name,
      subtitle: proj.language,
      href: `/projects/#${proj.id}`,
      keywords: `${proj.subtitle} ${proj.description} ${proj.stack.join(' ')}`,
      body: '',
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
