import { PROJECTS } from '../data/projects';

export interface RepoStats {
  stars: number;
  forks: number;
  pushedAt: string;
  license: string | null;
}

export interface CommitItem {
  repo: string;
  sha7: string;
  message: string;
  url: string;
  date: string;
}

const GITHUB_USER = 'LumiACGN';
const TIMEOUT_MS = 8000;

let repoStatsPromise: Promise<Map<string, RepoStats>> | null = null;
let recentCommitsPromise: Promise<CommitItem[]> | null = null;

function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'lumiacgn-site-build',
  };
  const token = typeof process !== 'undefined' ? process.env.GITHUB_TOKEN : undefined;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: buildHeaders(),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function getRepoStats(): Promise<Map<string, RepoStats>> {
  if (!repoStatsPromise) {
    repoStatsPromise = (async () => {
      const map = new Map<string, RepoStats>();
      const data = await fetchJson<
        Array<{
          name?: string;
          stargazers_count?: number;
          forks_count?: number;
          pushed_at?: string;
          license?: { spdx_id?: string } | null;
        }>
      >(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`);

      if (!Array.isArray(data)) return map;
      for (const repo of data) {
        if (!repo.name) continue;
        const spdx = repo.license?.spdx_id;
        map.set(repo.name.toLowerCase(), {
          stars: repo.stargazers_count ?? 0,
          forks: repo.forks_count ?? 0,
          pushedAt: repo.pushed_at ?? '',
          license: spdx && spdx !== 'NOASSERTION' ? spdx : null,
        });
      }
      return map;
    })();
  }
  return repoStatsPromise;
}

export function getRecentCommits(limit = 6): Promise<CommitItem[]> {
  if (!recentCommitsPromise) {
    recentCommitsPromise = (async () => {
      const repoNames = PROJECTS.map((p) => {
        if (!p.repoUrl) return null;
        const m = p.repoUrl.match(/github\.com\/LumiACGN\/([^/?#]+)/i);
        return m ? m[1] : null;
      }).filter((n): n is string => Boolean(n));

      const results = await Promise.all(
        repoNames.map(async (repo) => {
          const commits = await fetchJson<
            Array<{
              sha?: string;
              html_url?: string;
              commit?: {
                message?: string;
                author?: { date?: string };
                committer?: { date?: string };
              };
            }>
          >(`https://api.github.com/repos/${GITHUB_USER}/${repo}/commits?per_page=3`);

          if (!Array.isArray(commits)) return [] as CommitItem[];
          return commits
            .filter((c) => c.sha && c.html_url && c.commit?.message)
            .map((c) => ({
              repo,
              sha7: (c.sha ?? '').slice(0, 7),
              message: (c.commit?.message ?? '').split('\n')[0].trim(),
              url: c.html_url ?? '',
              date: c.commit?.author?.date ?? c.commit?.committer?.date ?? '',
            }));
        })
      );

      return results
        .flat()
        .sort((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf());
    })();
  }
  return recentCommitsPromise.then((items) => items.slice(0, limit));
}
