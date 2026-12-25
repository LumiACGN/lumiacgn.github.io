export type NoteCategory = 'Linux & Wayland' | 'Git & Shell' | 'Python' | 'Web & CSS';

export interface TilNote {
  id: string;
  title: string;
  category: NoteCategory;
  updatedAt: string;
  summary: string;
  lang: string;
  code: string;
  placeholder?: boolean;
}

export const TIL_NOTES: TilNote[] = [
  {
    id: 'niri-window-rule',
    title: 'niri 窗口浮动与透明度规则模板',
    category: 'Linux & Wayland',
    updatedAt: '2026-12-22',
    summary: '在 niri config.kdl 中按 app-id 精准匹配浮动弹窗、画中画窗口与圆角裁剪，避免全局副作用。',
    lang: 'kdl',
    code: `window-rule {
    match app-id=r#"^(pavucontrol|org\\.pulseaudio\\.pavucontrol)$"#
    open-floating true
    default-column-width { fixed 720; }
    geometry-corner-radius 12
    clip-to-geometry true
}`,
    placeholder: true,
  },
  {
    id: 'git-worktree-parallel',
    title: '用 git worktree 并行处理修复分支',
    category: 'Git & Shell',
    updatedAt: '2026-12-19',
    summary: '无需频繁 stash 或切换分支，直接把 hotfix 分支检出到相邻目录并行排查与跑测试。',
    lang: 'bash',
    code: `# 在上级目录创建独立工作区并切出修复分支
git worktree add ../repo-hotfix -b fix/token-refresh main

# 查看当前挂载的所有 worktree
git worktree list

# 合并完成后安全清理
git worktree remove ../repo-hotfix`,
    placeholder: true,
  },
  {
    id: 'python-uv-inline-script',
    title: 'PEP 723 单文件 Python 脚本内联依赖',
    category: 'Python',
    updatedAt: '2026-12-15',
    summary: '借助 uv run 自动读取脚本顶部 metadata 隔离依赖，写小工具不再污染全局环境或手动建 venv。',
    lang: 'python',
    code: `#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.12"
# dependencies = ["httpx>=0.28", "rich>=13.9"]
# ///
import httpx
from rich import print

resp = httpx.get("https://api.github.com/users/LumiACGN", timeout=10)
print({"login": resp.json()["login"], "public_repos": resp.json()["public_repos"]})`,
    placeholder: true,
  },
  {
    id: 'css-zero-fouc-theme',
    title: '静态站零闪烁（Zero-FOUC）双主题解析脚本',
    category: 'Web & CSS',
    updatedAt: '2026-12-11',
    summary: '在 <head> 中同步读取 URL 参数、localStorage 与系统偏好并写入 data-theme，杜绝暗色页首屏白闪。',
    lang: 'js',
    code: `(() => {
  const q = new URLSearchParams(location.search).get('theme');
  const saved = localStorage.getItem('lumi-theme');
  const theme =
    q === 'dark' || q === 'light' ? q :
    saved === 'dark' || saved === 'light' ? saved :
    matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
})();`,
    placeholder: true,
  },
  {
    id: 'systemd-user-timer',
    title: '用 systemd --user timer 替代 crontab',
    category: 'Linux & Wayland',
    updatedAt: '2026-12-06',
    summary: '支持 Persistent=true 补跑错过的任务，并直接通过 journalctl --user 查看完整标准输出与退出码。',
    lang: 'ini',
    code: `# ~/.config/systemd/user/check-data.timer
[Unit]
Description=Daily local data check

[Timer]
OnCalendar=*-*-* 09:30:00
Persistent=true
RandomizedDelaySec=5m

[Install]
WantedBy=timers.target`,
    placeholder: true,
  },
  {
    id: 'jq-json-filter',
    title: 'jq 常用筛选与结构重塑单行命令',
    category: 'Git & Shell',
    updatedAt: '2026-12-01',
    summary: '快速从 GitHub API JSON 列表中挑出非 fork 仓库并重塑为紧凑表格或 JSONL 输出。',
    lang: 'bash',
    code: `gh api "users/LumiACGN/repos?per_page=30&sort=updated" \\
  --jq '.[] | select(.fork | not) | {name, lang: .language, stars: .stargazers_count}'`,
    placeholder: true,
  },
];
