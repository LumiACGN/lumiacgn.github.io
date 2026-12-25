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

export const HERO_PROFILE_CODE = {
  filename: 'profile.ts',
  role: 'Software Engineer',
  focus: ['Linux Desktop', 'CLI Tooling', 'AI Workflow'],
  stack: ['Python', 'TypeScript', 'QML', 'Bash'],
  os: 'Arch Linux · niri + Quickshell',
  note: '// 视觉延续「墨染樱」，内容专注工程本身',
} as const;

export const HERO_PORTRAITS = [
  {
    id: 'portrait',
    label: '晴昼',
    src: '/images/hero-portrait.jpg',
    alt: '个人收藏二次元角色立绘',
    caption: '个人收藏 · 晴昼',
    seal: '路弥',
    pos: 'center 14%',
  },
  {
    id: 'night',
    label: '夜色',
    src: '/images/hero-night.jpg',
    alt: '暗夜蓝光下的二次元少女侧影',
    caption: '个人收藏 · 夜色',
    seal: '墨樱',
    pos: '54% 22%',
  },
  {
    id: 'bouquet',
    label: '花束',
    src: '/images/hero-bouquet.jpg',
    alt: '手持向日葵花束的二次元少女插画',
    caption: '个人收藏 · 花束',
    seal: '素笺',
    pos: 'center 18%',
  },
] as const;

export const TECH_STACK = [
  {
    domain: 'Languages',
    label: '编程语言',
    items: ['Python', 'TypeScript / JS', 'QML', 'Bash / Zsh', 'Go / Rust (占位)'],
  },
  {
    domain: 'Systems & Linux',
    label: '系统与桌面',
    items: ['Arch Linux', 'niri (Wayland)', 'Quickshell', 'Docker', 'systemd'],
  },
  {
    domain: 'Frontend & Web',
    label: '前端与工具',
    items: ['Astro', 'Vanilla CSS', 'HTML5 / SVG', 'Vite', 'Shiki'],
  },
  {
    domain: 'Workflow & AI',
    label: '工程流与 AI',
    items: ['Git / GitHub Actions', 'Neovim / VS Code', 'Claude Code', 'CLI Tooling'],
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
      '围绕 niri + Quickshell (Clavis Shell) 编写农历日历与 AI 用量看板等本地化小工具，并沉淀设计规范文档。',
    tags: ['QML', 'SVG', 'GitHub Actions'],
    placeholder: false,
  },
] as const;

export const CONTACT_LINKS = [
  { label: 'GitHub', value: 'github.com/LumiACGN', href: 'https://github.com/LumiACGN', external: true },
  { label: 'RSS', value: '/rss.xml', href: '/rss.xml', external: false },
  { label: 'Email (占位)', value: 'your-email@example.com', href: 'mailto:your-email@example.com', external: false, placeholder: true },
] as const;
