# 路弥 · 墨染樱 (`lumiacgn.github.io`)

基于 **Astro 7（静态输出）+ 纯手写 Vanilla CSS** 构建的程序员独立个人站：**视觉风格延续「墨染樱」二次元氛围，内容架构 100% 聚焦工程本身**（技术博客 / 开源项目 / TIL 笔记 / 工作台）。

视觉色板与基础规范继承自 [LumiACGN/LumiACGN](https://github.com/LumiACGN/LumiACGN)（`.claude/skills/profile-readme-design/`）。

## 核心特性

- **视觉是二次元，内容是程序员**：
  - 延续「墨夜樱（暗色）/ 素笺樱（浅色）」单色系纪律、月晕樱枝飘落 SVG、双发丝线墨纸面板与自选二次元氛围插画切换（`晴昼` / `夜色` / `花束`）。
  - 核心内容聚焦：`profile.ts` 代码名片、技术博客、开源项目（含语言指示点与技术亮点）、TIL 代码片段库（带锚点与一键复制）、技术栈矩阵、经历时间线与开发环境 `/uses`。
- **开发者体验**：
  - `⌘K` / `Ctrl+K` 全局命令面板，一键检索博客、TIL 笔记、项目与快捷动作。
  - `T` 快捷键即时切换昼夜主题（无首屏闪烁）。
  - Shiki 双主题（Catppuccin Mocha / Latte）代码高亮、代码块语言标题栏与一键复制、Sticky 卷目 TOC、阅读进度条、RSS 与 Sitemap。
- **零 TailwindCSS**：全部样式采用原生模块化 CSS（`src/styles/`）。

## 目录地图

```text
lumiacgn.github.io/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与部署
├── public/
│   ├── .nojekyll                  # 确保 _astro/ 静态资源被 GitHub Pages 原样提供
│   ├── favicon.svg                # 自适应明暗主题的樱瓣图标
│   └── images/                    # 自选插画（hero-portrait.jpg / hero-night.jpg / hero-bouquet.jpg）
├── src/
│   ├── content.config.ts          # Astro 7 内容集合配置
│   ├── content/posts/             # 技术博客 Markdown（4 篇占位示例）
│   ├── data/
│   │   ├── site.ts                # 导航、profile.ts 名片、技术栈、工作台与时间线
│   │   ├── projects.ts            # 开源项目列表（含 4 个真实仓库 + 2 个占位槽位）
│   │   └── notes.ts               # TIL 碎片笔记与代码片段库（6 条占位示例）
│   ├── styles/                    # tokens / base / layout / components / prose
│   ├── components/                # 顶栏、页脚、Hero、命令面板、氛围 SVG 等
│   ├── layouts/BaseLayout.astro   # 全局骨架与零闪烁主题脚本
│   └── pages/                     # 首页、博客、详情、项目、TIL 笔记、关于、404、RSS、搜索索引
└── NOTICE                         # 字体与开源组件署名
```

## 本地开发与构建

```bash
npm install
npm run dev      # 本地热更新预览
npm run build    # 生成静态站点至 dist/
npm run preview  # 本地预览构建产物
```

## 如何替换占位内容

1. **技术博客**：增删 `src/content/posts/*.md`，并将 frontmatter 的 `placeholder` 设为 `false`。
2. **开源项目**：编辑 `src/data/projects.ts`（已包含 `clavis-lunar-calendar`、`clavis-ai-usage`、`LumiACGN`、`fefw-wiki` 及两个占位槽位）。
3. **TIL 笔记与片段**：编辑 `src/data/notes.ts`。
4. **个人简介、技术栈与时间线**：编辑 `src/data/site.ts`。
5. **主视觉氛围图**：覆盖 `public/images/` 下同名文件即可。

## 发布到 GitHub Pages

目前 `https://lumiacgn.github.io/` 返回 404（原同名仓库已更名为 `fefw-wiki`）。准备好上线时：

1. 在 GitHub 上新建公开仓库 **`LumiACGN/lumiacgn.github.io`**；
2. 推送本地 `main` 分支：
   ```bash
   git remote add origin https://github.com/LumiACGN/lumiacgn.github.io.git
   git push -u origin main
   ```
3. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions** 即可自动部署。
