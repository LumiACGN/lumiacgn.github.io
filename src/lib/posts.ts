import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;
export type NoteEntry = CollectionEntry<'notes'>;

const dateFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function fmtDate(d: Date): string {
  return dateFormatter.format(d);
}

export function slugifyTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

export function readingMinutes(post: PostEntry): number {
  if (typeof post.data.readingMinutes === 'number' && post.data.readingMinutes > 0) {
    return post.data.readingMinutes;
  }
  const body = post.body ?? '';
  const stripped = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_~\-[\]()]/g, ' ');
  const cjk = (stripped.match(/[\u4e00-\u9fff\u3040-\u30ff]/g) ?? []).length;
  const latin = (stripped.replace(/[\u4e00-\u9fff\u3040-\u30ff]/g, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length;
  return Math.max(1, Math.ceil(cjk / 400 + latin / 220));
}

export async function getPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getNotes(): Promise<NoteEntry[]> {
  const all = await getCollection('notes');
  return all.sort((a, b) => b.data.updatedAt.valueOf() - a.data.updatedAt.valueOf());
}
