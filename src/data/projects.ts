export type ProjectCategory = '开源项目' | '桌面配置' | '占位示例';

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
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
    description:
      '为 niri + Quickshell（Clavis Shell）侧边栏日历增加农历、二十四节气、法定节假日「休/班」角标与悬停详情。全部本地计算，零网络请求、明暗主题自适应。',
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
    description:
      '聚合 DeepSeek / GLM / Kimi / OpenRouter 余额与配额，以及 Claude Code 本地 token 用量与 5h 计费速率。附带 7/14/30 天堆叠柱状图与缓存命中率折线。',
    stack: ['Python', 'QML', 'Bash', 'jq'],
    repoUrl: 'https://github.com/LumiACGN/clavis-ai-usage',
    status: '真实仓库',
    featured: true,
  },
  {
    id: 'lumi-profile',
    name: 'LumiACGN',
    subtitle: '「墨夜樱」GitHub Profile 设计规范',
    category: '开源项目',
    description:
      '本站点视觉语言的源头：包含手绘 SVG 樱花横幅、内嵌霞鹜文楷子集字体、世界观题词卡、「勇者部六条」与「妹控二十条」和风挂轴生成器，以及完整设计 Skill。',
    stack: ['Python', 'SVG / SMIL', 'GitHub Actions'],
    repoUrl: 'https://github.com/LumiACGN/LumiACGN',
    status: '真实仓库',
    featured: true,
  },
  {
    id: 'fefw-wiki',
    name: 'fefw-wiki',
    subtitle: '静态资料站实验',
    category: '开源项目',
    description:
      '基于 GitHub Pages 托管的 HTML 静态资料站仓库（目前占据 lumiacgn.github.io/fefw-wiki/ 子路径）。后续可在个人站中做专题归档或跳转。',
    stack: ['HTML', 'CSS', 'GitHub Pages'],
    repoUrl: 'https://github.com/LumiACGN/fefw-wiki',
    demoUrl: 'https://lumiacgn.github.io/fefw-wiki/',
    status: '真实仓库',
    featured: false,
  },
  {
    id: 'placeholder-cli-tool',
    name: '[占位项目 · 开源工具]',
    subtitle: '替换为你的主力命令行或后端项目',
    category: '占位示例',
    description:
      '这里预留给你的下一个硬核工程项目：可以是 Rust / Go CLI 工具、MCP 插件、编译器小玩具或全栈服务。编辑 src/data/projects.ts 即可替换文案与仓库链接。',
    stack: ['待填写', 'CLI / Tool'],
    status: '占位槽位',
    featured: true,
    placeholder: true,
  },
  {
    id: 'placeholder-acgn-tool',
    name: '[占位项目 · 二次元小工具]',
    subtitle: '替换为追番记录、壁纸或立绘工具',
    category: '占位示例',
    description:
      '程序员最浪漫的事就是为喜欢的美少女写小工具：比如自动追番日历、Galgame 存档同步脚本、SVG 题词生成器等。这里为你留好了专属席位。',
    stack: ['待填写', 'ACGN'],
    status: '占位槽位',
    featured: false,
    placeholder: true,
  },
];
