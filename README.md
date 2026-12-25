# 路弥 · 墨染樱 (`lumiacgn.github.io`)

基于 **Astro 7（静态输出）+ 纯手写 Vanilla CSS** 构建的程序员独立个人站与二次元画卷。视觉规范严格延续 [LumiACGN/LumiACGN](https://github.com/LumiACGN/LumiACGN) 的「墨夜樱」设计系统（`.claude/skills/profile-readme-design/`）。

## 设计特色

- **单一色系克制美学**：严格遵循「主色樱粉 / 辅色 mauve / 强调深樱与朱印」纪律，支持 **墨夜樱（暗色）** 与 **素笺樱（浅色）** 无闪烁双主题切换。
- **签名级视觉元素**：复刻 GitHub 主页的月晕、墨痕、樱枝、凹口樱瓣 SVG、双发丝线墨纸面板、三句打字题词、「勇者部六条」、「喜欢的句子」以及「妹控二十条」和风挂轴。
- **程序员友好**：原生 `⌘K` 全局命令搜索面板、Shiki 双主题（Catppuccin Mocha / Latte）代码高亮、代码块语言标签与一键复制、阅读进度条、Sticky 卷目 TOC、RSS 订阅与自动 Sitemap。
- **零 TailwindCSS**：全部样式为模块化原生 CSS（`src/styles/`），易于理解、维护与定制。

## 目录地图

```text
lumiacgn.github.io/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与部署
├── public/
│   ├── .nojekyll                  # 确保 _astro/ 静态资源被 GitHub Pages 原样提供
│   ├── favicon.svg                # 自适应明暗主题的樱瓣图标
│   └── images/                    # 本地插画素材（替换同名文件即可换图）
├── src/
│   ├── content.config.ts          # Astro 7 内容集合配置
│   ├── content/posts/             # Markdown 博客文章（当前为 4 篇占位示例）
│   ├── data/
│   │   ├── site.ts                # 站点信息、导航、题词、勇者部六条、妹控二十条
│   │   ├── projects.ts            # 项目与桌面扩展列表
│   │   └── acgn.ts                # 二次元画廊、本命人物与追番 / Galgame 手账
│   ├── styles/                    # tokens / base / layout / components / prose
│   ├── components/                # 顶栏、页脚、Hero、命令面板、花瓣组件等
│   ├── layouts/BaseLayout.astro   # 全局 HTML 骨架与防闪烁主题脚本
│   └── pages/                     # 首页、札记、文章详情、造物、二次元、关于、404、RSS、搜索索引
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

1. **增删文章**：编辑或删除 `src/content/posts/` 下的占位 `.md` 文件，新增文章并将 frontmatter 的 `placeholder` 设为 `false` 即可移除顶部占位提示。
2. **修改站点文案与信条**：编辑 `src/data/site.ts`。
3. **更新项目列表**：编辑 `src/data/projects.ts`（已填入你的真实仓库 `clavis-lunar-calendar`、`clavis-ai-usage`、`LumiACGN`、`fefw-wiki`，外加两个占位槽位）。
4. **更新二次元画廊与手账**：编辑 `src/data/acgn.ts`，并将新插画放入 `public/images/`。

## 发布到 GitHub Pages

目前 `https://lumiacgn.github.io/` 返回 404（原仓库已更名为 `fefw-wiki`）。当你准备好上线时：

1. 在 GitHub 上新建公开仓库 **`LumiACGN/lumiacgn.github.io`**；
2. 在本地执行：
   ```bash
   git remote add origin https://github.com/LumiACGN/lumiacgn.github.io.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**，等待工作流自动完成部署即可访问 `https://lumiacgn.github.io/`。
