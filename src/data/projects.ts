export type ProjectCategory = '开源项目' | '桌面配置' | '占位示例';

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
    status: '真实仓库',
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
    status: '真实仓库',
    featured: true,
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
    status: '真实仓库',
    featured: true,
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
    status: '真实仓库',
    featured: false,
  },
  {
    id: 'placeholder-cli-backend',
    name: '[占位项目 · CLI / 后端服务]',
    subtitle: '预留用于主力命令行工具或服务端项目',
    category: '占位示例',
    language: 'Go / Rust',
    description:
      '这里预留给你的下一个硬核工程项目：例如高性能 CLI 工具、MCP Server、任务调度器或 HTTP API 服务。编辑 src/data/projects.ts 即可替换文案与仓库链接。',
    highlights: ['可替换亮点一', '可替换亮点二', '支持仓库/在线双链'],
    stack: ['Go / Rust', 'CLI', 'HTTP API'],
    status: '占位槽位',
    featured: true,
    placeholder: true,
  },
  {
    id: 'placeholder-web-tooling',
    name: '[占位项目 · 前端 / 效率工具]',
    subtitle: '预留用于 Web 工具、脚本或浏览器扩展',
    category: '占位示例',
    language: 'TypeScript',
    description:
      '可以展示你的浏览器插件、开发者小工具、组件库或自动化构建脚本。保留了语言指示点、特性摘要与技术栈标签结构。',
    highlights: ['可替换亮点一', '可替换亮点二'],
    stack: ['TypeScript', 'Web', 'Tooling'],
    status: '占位槽位',
    featured: false,
    placeholder: true,
  },
];
