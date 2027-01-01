# 路弥 · 墨染樱 (`lumiacgn.github.io`)

基于 **Astro 7（静态输出 + Sätteri）+ 纯手写模块化 Vanilla CSS** 构建的程序员独立个人站：**视觉风格延续「墨染樱」二次元氛围，内容架构 100% 聚焦工程本身**（技术博客 / 开源项目 / TIL 笔记 / 标签归档 / 工作台）。

视觉色板与基础规范继承自 [LumiACGN/LumiACGN](https://github.com/LumiACGN/LumiACGN)（`.claude/skills/profile-readme-design/`）。

## 核心特性

- **视觉统一、单色系纪律**：
  - 延续「墨夜樱（暗色）/ 素笺樱（浅色）」色系，拆分 `--sakura` 装饰色与 `--sakura-ink` 文字色，浅色模式满足 WCAG AA 对比度。
  - 随容器定位的月晕樱枝 SVG（`HeroMoon.astro`），暗/浅双主题固定插画（`night` / `bouquet`）配合调色层与 `astro:assets` AVIF/WebP 响应式输出。
  - 自托管 **LXGW WenKai Screen** 与 **JetBrains Mono**（零外链字体阻塞），自定义 CSS 变量驱动的单色系 Shiki 主题（`sumi-zakura`），名片、博客与 TIL 共用同一套高亮配色。
- **程序员体验**：
  - 构建时同步 GitHub 仓库统计（★ / 更新时间 / License）与最近提交动态（`Now & Activity` 板块），每日定时构建刷新。
  - 原生 `<dialog>` 命令面板（`⌘K` / `Ctrl K` / `/`）：支持焦点陷阱、IME 输入法保护、AND 分词与命中高亮、正文检索与快捷操作。
  - `T` 键即时切换昼夜主题，零闪烁引导与 `theme-color` 同步。
  - 构建时生成代码块语言/标题栏与 diff/高亮行状态、可点击标题锚点、滚动 `scaleX` 阅读进度条、Sticky 卷目 TOC（移动端折叠 `<details>`）、表格 `table-wrap` 语义滚动包裹。
  - TIL 笔记改为 Content Collection（支持语法高亮、锚点定位与一键复制链接），静态标签页 `/tags/` 与 `/tags/[tag]/`，全文 RSS（含 `rss.xsl` 与 `atom:link`）、Sitemap、JSON-LD 与终端风 404 页。
- **零 TailwindCSS**：模块化原生 CSS（`src/styles/`）。

## 目录地图

```text
lumiacgn.github.io/
├── .github/workflows/deploy.yml   # GitHub Pages 自动校验、定时刷新与部署
├── public/
│   ├── .nojekyll                  # 确保 _astro/ 静态资源原样提供
│   ├── favicon.svg                # 自适应明暗主题的樱瓣图标
│   ├── og-default.png             # 静态默认 Open Graph 分享图 (1200×630)
│   ├── robots.txt                 # 爬虫规则与 Sitemap 声明
│   └── rss.xsl                    # RSS 暗色阅读样式表
├── src/
│   ├── assets/illustrations/      # 源插画（构建时输出 AVIF/WebP/JPEG）
│   ├── content.config.ts          # Astro 7 内容集合（posts / notes）
│   ├── content/
│   │   ├── posts/                 # 技术博客 Markdown
│   │   └── notes/                 # TIL 笔记与代码片段 Markdown
│   ├── data/
│   │   ├── site.ts                # 站点信息、Hero profile.ts、NOW 近况、技术栈与时间线
│   │   ├── projects.ts            # 开源项目列表（收录全部 13 个公开仓库：桌面应用与扩展 / DSH 插件 / 主题与 Skill / 开源项目）
│   │   └── illustrations.ts       # 插画元数据与画师署名 credit 字段
│   ├── lib/
│   │   ├── posts.ts               # 文章/笔记查询、阅读时长、日期与标签 slug 工具
│   │   ├── github.ts              # 构建时 GitHub REST API 统计与提交记录
│   │   ├── shiki.mjs              # 单色系 Shiki 主题与构建时代码块标题栏
│   │   ├── hast-heading-anchors.ts# Sätteri 标题锚点插件
│   │   └── hast-table-wrap.ts     # Sätteri 表格滚动容器包裹插件
│   ├── scripts/                   # 打包后的交互模块（theme/header/cmdk/copy/hero/filters/article/not-found）
│   ├── styles/                    # tokens/base/layout/panels/hero/listing/cmdk/about/prose/utilities
│   ├── components/                # 顶栏、页脚 Colophon、Hero、命令面板、文章/项目/笔记卡片
│   ├── layouts/BaseLayout.astro   # 全局骨架、SEO/JSON-LD 与零闪烁主题引导
│   └── pages/                     # 首页、博客、详情、标签、项目、笔记、关于、404、RSS、搜索索引
└── NOTICE                         # 字体、组件与插画版权说明
```

## 本地开发与校验

要求 Node.js `>=22.23.4`。

```bash
npm ci
npm run dev      # 本地热更新预览
npm run check    # 类型与 Astro 模板校验
npm run build    # 生成静态站点至 dist/
npm run preview  # 本地预览 dist/ 构建产物
```

## 待补充内容

1. **插画画师署名（`credit` 字段）**：打开 `src/data/illustrations.ts`，为 `night`、`bouquet`、`portrait` 填写 `credit.artist` 与 `credit.source`（填写后插画说明处会自动渲染画师链接），并同步更新 `NOTICE`。当前 `bouquet.jpg` 使用了仓库历史中的向日葵花束图（原 `hero-bouquet2.jpg`），如需更换直接覆盖 `src/assets/illustrations/bouquet.jpg`。
2. **最近在做（`NOW`）**：编辑 `src/data/site.ts` 中的 `NOW` 常量替换占位条目。
3. **技术博客、项目与 TIL 笔记**：编辑 `src/content/posts/*.md`、`src/data/projects.ts` 与 `src/content/notes/*.md`，并将正式条目的 `placeholder` 设为 `false`。

## 许可声明

本仓库代码与原创内容采用 **MIT + NO CLAUDE License (MITNC-1.0)** 许可，详见 [LICENSE](LICENSE)。第三方字体、依赖与插画权属详见 [NOTICE](NOTICE)。
