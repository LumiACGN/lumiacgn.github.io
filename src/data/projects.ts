export type ProjectCategory = '桌面应用与扩展' | 'DSH 插件' | '主题与 Skill' | '开源项目';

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
    id: 'mithrilsql',
    name: 'MithrilSQL',
    subtitle: '超轻量跨平台桌面 SQL 客户端（MySQL / ClickHouse / DuckDB）',
    category: '桌面应用与扩展',
    language: 'Rust',
    description:
      '基于 Tauri v2 + Rust + Vue 3 + CodeMirror 6 构建的超轻量桌面 SQL 客户端，替代臃肿 JVM/Electron 工具。内置嵌入式 DuckDB 引擎，空闲内存仅约 38–50 MB RSS，双向虚拟滚动网格保障宽表 60fps 流畅浏览。',
    highlights: ['Tauri v2 + Rust，空闲仅 38–50 MB', 'MySQL / ClickHouse / 内置 DuckDB', 'CodeMirror 6 与双向虚拟滚动宽表'],
    stack: ['Rust', 'Vue 3', 'TypeScript', 'Tauri v2', 'CodeMirror 6'],
    repoUrl: 'https://github.com/LumiACGN/MithrilSQL',
    status: '持续维护',
    featured: true,
  },
  {
    id: 'dsh-taskkit',
    name: 'dsh-taskkit',
    subtitle: 'DeepSeek Harness 本地确定性工作流工作台',
    category: 'DSH 插件',
    language: 'JavaScript',
    description:
      '将本地多阶段批处理脚本收敛为声明式工作台：执行期零 AI Token、零第三方依赖，配置与源码物理隔离。内置 patch_file（多编码防损坏自动回滚）/ exec / unzip（防 Zip Slip）/ confirm / file_op 五种原子步骤与分阶段 Dry Run 行级 Diff 预览。',
    highlights: ['零运行时 Token · 零依赖 · 数据隔离', '五种原子步骤与原始字节回滚', '分阶段编排 · Dry Run 行级 Diff'],
    stack: ['JavaScript', 'Node.js', 'DSH Plugin', 'ESM'],
    repoUrl: 'https://github.com/LumiACGN/dsh-taskkit',
    status: '持续维护',
    featured: true,
  },
  {
    id: 'dsh-codekit',
    name: 'dsh-codekit',
    subtitle: 'DeepSeek Harness 轻量代码编辑器与工作台插件',
    category: 'DSH 插件',
    language: 'JavaScript',
    description:
      '嵌入 DSH 对话右侧分屏的 CodeMirror 6 轻量代码工作台（启动壳 < 8 KiB，零后台监听）。支持文件树、Quick Open（Alt+P）、流式全局搜索替换、内联 Git Blame、单文件提交历史、文本转换工具、极简终端及 Ctrl+L 一键引用代码行号到对话。',
    highlights: ['< 8 KiB 按需加载 · 极低内存', 'CodeMirror 6 + 全局搜索 + Git Blame', 'Ctrl+L 一键引用行号到对话'],
    stack: ['JavaScript', 'CodeMirror 6', 'DSH Plugin'],
    repoUrl: 'https://github.com/LumiACGN/dsh-codekit',
    status: '持续维护',
    featured: true,
  },
  {
    id: 'dsh-source-control',
    name: 'dsh-source-control',
    subtitle: 'DeepSeek Harness 多工作区 Git 源代码管理插件',
    category: 'DSH 插件',
    language: 'JavaScript',
    description:
      '无第三方运行时依赖的 DSH 多工作区 Git 面板。支持跨工作区聚合扫描、双栏彩色 Unified Diff、Hunk/行级暂存与丢弃、储藏/分支/提交历史/软回滚、线性 rebase --autostash 拉取与 AI 单行 Conventional Commit 生成。',
    highlights: ['多工作区聚合 + 双栏 Diff', 'Hunk/行级暂存 · Rebase 冲突保护', 'AI 单行提交信息 · 零运行时依赖'],
    stack: ['JavaScript', 'Git', 'DSH Plugin'],
    repoUrl: 'https://github.com/LumiACGN/dsh-source-control',
    status: '持续维护',
    featured: true,
  },
  {
    id: 'dsh-theme-ruruka',
    name: 'dsh-theme-ruruka',
    subtitle: 'DeepSeek Harness 4K 魔法少女彩漫主题插件',
    category: '主题与 Skill',
    language: 'JavaScript',
    description:
      '面向 DeepSeek Harness（DSH 0.2.2 – 0.4.x）的开源彩漫主题插件。内置 39 张 4K 分镜母版、SVG 蕾丝花边与魔法道具装饰、昼夜双生配色，通过 Cordis 零侵入注入并支持一键还原官方默认。',
    highlights: ['39 张 4K 分镜与昼夜双生', '51/51 WCAG 对比度断言', 'Cordis 零侵入 · npm/CLI 安装'],
    stack: ['JavaScript', 'CSS', 'Python', 'SVG', 'Cordis'],
    repoUrl: 'https://github.com/LumiACGN/dsh-theme-ruruka',
    status: '持续维护',
    featured: false,
  },
  {
    id: 'agy-theme-lumiacgn',
    name: 'agy-theme-lumiacgn',
    subtitle: 'Antigravity 原生 4K 二次元主题插件包',
    category: '主题与 Skill',
    language: 'Python',
    description:
      '面向 27 英寸 4K 屏精调的 Antigravity 原生主题插件包（3840×2160），涵盖 Kisaki Fumo、森亚露露卡漫画原稿 / 暗夜哥特 / 双色特装与 Gemini 双子星穹共 11 套预设。内置 Python 4K 网点与动画 WebP 构建管线，全套色板及 18 项 Prism token 均通过 WCAG 2.1 AA 自动化校验。',
    highlights: ['11 套原生 4K 主题预设', 'Python 4K 网点与动画 WebP 管线', 'WCAG 2.1 AA 自动化校验'],
    stack: ['Python', 'SVG', 'WebP', 'PowerShell', 'Shell'],
    repoUrl: 'https://github.com/LumiACGN/agy-theme-lumiacgn',
    status: '持续维护',
    featured: false,
  },
  {
    id: 'gemini-web-image-skill',
    name: 'gemini-web-image-skill',
    subtitle: '超低 Token 的 Gemini 网页端生图与落盘 Agent Skill',
    category: '主题与 Skill',
    language: 'JavaScript',
    description:
      '面向各类编码 Agent 的通用全局 Skill（零外部依赖，仅用 Node.js 内置模块），自动通过 Gemini 网页端生成本地栅格素材、校验文件魔数并落盘至项目目录，杜绝假外链与付费 API 依赖。',
    highlights: ['极低上下文 Token 路由 SOP', '零依赖跨平台抓取与魔数校验', 'Agent 无关全局 Skill'],
    stack: ['JavaScript', 'Agent Skill', 'Node.js'],
    repoUrl: 'https://github.com/LumiACGN/gemini-web-image-skill',
    status: '开源 Skill',
    featured: false,
  },
  {
    id: 'dsh-acgn-theme-skill',
    name: 'dsh-acgn-theme-skill',
    subtitle: 'DeepSeek Harness 通用二次元主题工程开发 Skill',
    category: '主题与 Skill',
    language: 'Markdown',
    description:
      '面向 DSH 桌面端与 Web GUI 的通用二次元主题插件开发 Skill，沉淀架构契约、全界面安全适配地图、4K 舞台与 WCAG 双背衬校验及 16 条实战踩坑根治方案，不绑定具体角色或画风。',
    highlights: ['全界面适配地图与架构契约', '4K 舞台与 WCAG 双背衬规范', '16 条实战踩坑与三层校验'],
    stack: ['Agent Skill', 'CSS Tokens', 'DSH Plugin'],
    repoUrl: 'https://github.com/LumiACGN/dsh-acgn-theme-skill',
    status: '开源 Skill',
    featured: false,
  },
  {
    id: 'clavis-lunar-calendar',
    name: 'clavis-lunar-calendar',
    subtitle: 'Clavis Shell 农历日历扩展',
    category: '桌面应用与扩展',
    language: 'JavaScript',
    description:
      '为 niri + Quickshell（Clavis Shell）侧边栏日历增加农历、二十四节气、法定节假日「休/班」角标与悬停详情。全部本地计算，零网络请求、明暗主题自适应。',
    highlights: ['离线本地历法', '休/班角标与节气', 'overlay 零侵入安装'],
    stack: ['JavaScript', 'QML', 'Python', 'Bash'],
    repoUrl: 'https://github.com/LumiACGN/clavis-lunar-calendar',
    status: '开源仓库',
    featured: false,
  },
  {
    id: 'clavis-ai-usage',
    name: 'clavis-ai-usage',
    subtitle: 'Clavis Shell AI 用量看板',
    category: '桌面应用与扩展',
    language: 'Python',
    description:
      '聚合 DeepSeek / GLM / Kimi / OpenRouter 余额与配额，以及 Claude Code 本地 token 用量与 5h 计费速率。附带 7/14/30 天堆叠柱状图与缓存命中率折线。',
    highlights: ['多供应商余额聚合', 'Claude Code 速率监控', '180 天本地历史'],
    stack: ['Python', 'QML', 'Bash', 'jq'],
    repoUrl: 'https://github.com/LumiACGN/clavis-ai-usage',
    status: '开源仓库',
    featured: false,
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
