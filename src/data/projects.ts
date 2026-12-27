export type ProjectCategory = '主题插件' | '桌面配置' | '开源项目';

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  language: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  status: string;
  featured?: boolean;
  placeholder?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dsh-theme-ruruka',
    name: 'dsh-theme-ruruka',
    subtitle: 'DeepSeek Harness 4K 魔法少女彩漫主题插件',
    category: '主题插件',
    language: 'JavaScript',
    description:
      '面向 DeepSeek Harness（DSH 0.2.2 – 0.4.x）的开源彩漫主题插件。内置 39 张 4K 分镜母版、SVG 蕾丝花边与魔法道具装饰、昼夜双生配色，通过 Cordis 零侵入注入并支持一键还原官方默认。',
    highlights: ['39 张 4K 分镜与昼夜双生', '51/51 WCAG 对比度断言', 'Cordis 零侵入 · npm/CLI 安装'],
    stack: ['JavaScript', 'CSS', 'Python', 'SVG', 'Cordis'],
    repoUrl: 'https://github.com/LumiACGN/dsh-theme-ruruka',
    status: '持续维护',
    featured: true,
  },
  {
    id: 'agy-theme-lumiacgn',
    name: 'agy-theme-lumiacgn',
    subtitle: 'Antigravity 原生 4K 二次元主题插件包',
    category: '主题插件',
    language: 'Python',
    description:
      '面向 27 英寸 4K 屏精调的 Antigravity 原生主题插件包（3840×2160），涵盖 Kisaki Fumo、森亚露露卡漫画原稿 / 暗夜哥特 / 双色特装与 Gemini 双子星穹共 11 套预设。内置 Python 4K 网点与动画 WebP 构建管线，全套色板及 18 项 Prism token 均通过 WCAG 2.1 AA 自动化校验。',
    highlights: ['11 套原生 4K 主题预设', 'Python 4K 网点与动画 WebP 管线', 'WCAG 2.1 AA 自动化校验'],
    stack: ['Python', 'SVG', 'WebP', 'PowerShell', 'Shell'],
    repoUrl: 'https://github.com/LumiACGN/agy-theme-lumiacgn',
    status: '持续维护',
    featured: true,
  },
  {
    id: 'clavis-lunar-calendar',
    name: 'clavis-lunar-calendar',
    subtitle: 'Clavis Shell 农历日历扩展',
    category: '桌面配置',
    language: 'JavaScript',
    description:
      '为 niri + Quickshell（Clavis Shell）侧边栏日历增加农历、二十四节气、法定节假日「休/班」角标与悬停详情。全部本地计算，零网络请求、明暗主题自适应。',
    highlights: ['离线本地历法', '休/班角标与节气', 'overlay 零侵入安装'],
    stack: ['JavaScript', 'QML', 'Python', 'Bash'],
    repoUrl: 'https://github.com/LumiACGN/clavis-lunar-calendar',
    status: '开源仓库',
    featured: true,
  },
  {
    id: 'clavis-ai-usage',
    name: 'clavis-ai-usage',
    subtitle: 'Clavis Shell AI 用量看板',
    category: '桌面配置',
    language: 'Python',
    description:
      '聚合 DeepSeek / GLM / Kimi / OpenRouter 余额与配额，以及 Claude Code 本地 token 用量与 5h 计费速率。附带 7/14/30 天堆叠柱状图与缓存命中率折线。',
    highlights: ['多供应商余额聚合', 'Claude Code 速率监控', '180 天本地历史'],
    stack: ['Python', 'QML', 'Bash', 'jq'],
    repoUrl: 'https://github.com/LumiACGN/clavis-ai-usage',
    status: '开源仓库',
    featured: true,
  },
  {
    id: 'lumiacgn-github-io',
    name: 'lumiacgn.github.io',
    subtitle: '「墨染樱」程序员独立个人站',
    category: '开源项目',
    language: 'Astro',
    description:
      '基于 Astro 7（Sätteri）与模块化 Vanilla CSS 构建的程序员独立个人站：自托管字体、单色系 CSS 变量 Shiki 高亮、原生 <dialog> 命令面板、构建时 GitHub 动态同步与全文 RSS。',
    highlights: ['零 Tailwind 模块化 CSS', '自托管字体与单色系 Shiki', '构建时 GitHub 动态同步'],
    stack: ['Astro', 'TypeScript', 'Vanilla CSS', 'Shiki', 'Sätteri'],
    repoUrl: 'https://github.com/LumiACGN/lumiacgn.github.io',
    demoUrl: 'https://lumiacgn.github.io/',
    status: '本站源码',
    featured: false,
  },
  {
    id: 'lumi-profile',
    name: 'LumiACGN',
    subtitle: 'GitHub Profile 自动化与设计规范',
    category: '开源项目',
    language: 'Python',
    description:
      '本站点「墨染樱」视觉语言的源头仓库，内置 pyftsubset 字体子集化脚本、SVG/SMIL 卡片生成器、CI 自动更新工作流以及完整的设计规范 Skill 文档。',
    highlights: ['字体子集化流水线', '双主题 SVG 生成器', 'GitHub Actions CI'],
    stack: ['Python', 'SVG / SMIL', 'GitHub Actions'],
    repoUrl: 'https://github.com/LumiACGN/LumiACGN',
    status: '开源仓库',
    featured: false,
  },
  {
    id: 'fefw-wiki',
    name: 'fefw-wiki',
    subtitle: 'GitHub Pages 静态资料站',
    category: '开源项目',
    language: 'HTML',
    description:
      '基于 GitHub Pages 托管的 HTML 静态资料站仓库（目前占据 lumiacgn.github.io/fefw-wiki/ 子路径），可作为静态部署与结构化文档实验参考。',
    highlights: ['静态托管', 'HTTPS 强制启用', '零运行时依赖'],
    stack: ['HTML', 'CSS', 'GitHub Pages'],
    repoUrl: 'https://github.com/LumiACGN/fefw-wiki',
    demoUrl: 'https://lumiacgn.github.io/fefw-wiki/',
    status: '静态站点',
    featured: false,
  },
];
