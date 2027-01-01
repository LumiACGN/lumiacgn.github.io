export interface NavItem {
  label: string;
  href: string;
  match?: string;
}

export const SITE = {
  title: '路弥 · 墨染樱',
  shortTitle: '墨染樱',
  owner: '路弥',
  handle: 'LumiACGN',
  url: 'https://lumiacgn.github.io',
  githubUrl: 'https://github.com/LumiACGN',
  profileRepoUrl: 'https://github.com/LumiACGN/LumiACGN',
  description:
    '路弥 (LumiACGN) 的独立技术站点 —— 开源项目、系统与桌面工程笔记、TIL 代码片段。采用「墨染樱」视觉语言。',
  subtitle: 'LumiACGN · Software Engineer · 系统工具 / Linux 桌面 / 工程实践',
  verticalColophon: '二〇二六 · 墨染樱 · 开发者私邸',
  footerEpigraph: '路弥 · LumiACGN · Code & Craft',
  nav: [
    { label: '首页', href: '/', match: '/' },
    { label: '博客', href: '/posts/', match: '/posts' },
    { label: '项目', href: '/projects/', match: '/projects' },
    { label: '笔记', href: '/notes/', match: '/notes' },
    { label: '关于', href: '/about/', match: '/about' },
  ] satisfies NavItem[],
};

export const HERO_PROFILE_SOURCE = `export const developer = {
  role: 'Software Engineer',
  focus: [
    'Linux Desktop',
    'CLI Tooling',
    'AI Workflow',
  ],
  stack: ['Rust', 'TypeScript', 'Python', 'QML'],
  os: 'Arch Linux · niri + Quickshell',
} as const;
// LumiACGN · 系统工具 / Linux 桌面 / 工程实践`;

export const TECH_STACK = [
  {
    domain: 'Languages',
    label: '编程语言',
    items: ['Python', 'TypeScript / JS', 'QML', 'Bash / Zsh', 'Rust'],
  },
  {
    domain: 'Systems & Linux',
    label: '系统与桌面',
    items: ['Arch Linux', 'niri (Wayland)', 'Quickshell', 'Docker', 'systemd'],
  },
  {
    domain: 'Frontend & Web',
    label: '前端与工具',
    items: ['Astro', 'Vue 3', 'Tauri v2', 'CodeMirror 6', 'Vanilla CSS', 'HTML5 / SVG', 'Vite', 'Shiki'],
  },
  {
    domain: 'Workflow & AI',
    label: '工程流与 AI',
    items: ['Git / GitHub Actions', 'DeepSeek Harness', 'Agent Skills', 'Neovim / VS Code', 'Claude Code', 'CLI Tooling'],
  },
] as const;

export const WORKSTATION_SPEC = [
  { key: 'OS', val: 'Arch Linux (x86_64 · Wayland)' },
  { key: 'Compositor', val: 'niri + Quickshell (Clavis Shell)' },
  { key: 'Shell Ext', val: 'clavis-lunar-calendar · clavis-ai-usage' },
  { key: 'Editor', val: 'Neovim / VS Code (占位可替换)' },
  { key: 'Terminal', val: 'Bash / Zsh · jq · rg · git' },
  { key: 'Site Engine', val: 'Astro 7 静态构建 · 原生 Vanilla CSS' },
] as const;

export const EXPERIENCE_TIMELINE = [
  {
    period: '2026 — 至今',
    title: '[占位] 当前方向 / 职位名称',
    org: '[团队 / 公司 / 独立开发]',
    summary:
      '这里预留填写你目前的工程方向、核心负责系统或代表性成果。编辑 src/data/site.ts 即可替换。',
    tags: ['系统工程', '自动化工具', 'AI 工作流'],
    placeholder: true,
  },
  {
    period: '2024 — 2026',
    title: '[占位] 代表性工程经历 / 项目阶段',
    org: '[项目或组织占位]',
    summary:
      '可记录曾经攻克的性能优化、后端架构改造、桌面效率工具开发或团队基础设施建设。',
    tags: ['Python', 'Linux', 'CLI'],
    placeholder: true,
  },
  {
    period: '开源起点',
    title: '[占位] 开源实践与技术积累',
    org: 'github.com/LumiACGN',
    summary:
      '围绕 Tauri v2 + Rust 打造超轻量 SQL 客户端 MithrilSQL，开发 DeepSeek Harness 工作台插件套件（dsh-taskkit、dsh-codekit、dsh-source-control），维护 Clavis Shell 桌面扩展、4K 主题插件与 Agent Skills。',
    tags: ['Rust', 'TypeScript', 'Python', 'QML'],
    placeholder: false,
  },
] as const;

export const NOW = {
  updatedAt: '2027-01-01',
  items: [
    '打造超轻量桌面 SQL 客户端 MithrilSQL（Tauri v2 + Rust + Vue 3，内置 DuckDB，空闲仅 ~38–50 MB）。',
    '完善 DeepSeek Harness 工程插件套件：dsh-taskkit（本地确定性工作流）、dsh-codekit（轻量代码工作台）、dsh-source-control（多工作区 Git）。',
    '持续维护 4K 主题插件（dsh-theme-ruruka 等）与通用 Agent Skills（gemini-web-image-skill、dsh-acgn-theme-skill）。',
  ],
  placeholder: false,
} as const;

export const CONTACT_LINKS = [
  { label: 'GitHub', value: 'github.com/LumiACGN', href: 'https://github.com/LumiACGN', external: true },
  { label: 'RSS', value: '/rss.xml', href: '/rss.xml', external: false },
  { label: 'Email (占位)', value: 'your-email@example.com', href: 'mailto:your-email@example.com', external: false, placeholder: true },
] as const;
