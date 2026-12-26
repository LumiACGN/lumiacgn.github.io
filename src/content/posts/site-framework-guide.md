---
title: "站点使用与内容替换指南（Astro 7 + 墨染樱框架）"
description: "说明如何增删博客 Markdown、更新项目与 TIL 笔记、调整技术栈与部署到 GitHub Pages。"
pubDate: 2026-11-18
category: "站点指南"
tags: ["Astro", "GitHub Pages", "文档"]
featured: false
placeholder: true
readingMinutes: 3
---

> 本篇为框架自带指南，当你把各处占位数据替换成真实内容后，随时可以删除或保留作备忘。

整个站点的定位非常明确：**视觉上保留「墨染樱」二次元氛围，内容架构 100% 服务程序员个人站**（技术博客 / 开源项目 / TIL 代码笔记 / 关于与工作台）。

## 目录与数据真源速查

| 路径 | 用途 |
| --- | --- |
| `src/content/posts/*.md` | 长文技术博客（新增 `.md` 即自动生成页面、RSS 与搜索索引） |
| `src/data/site.ts` | 站点标题、导航、Hero `profile.ts` 卡片、技术栈、工作台与时间线 |
| `src/data/projects.ts` | 开源项目与桌面配置列表（已填入你 GitHub 上 4 个真实仓库） |
| `src/data/notes.ts` | TIL 碎片笔记与可一键复制的代码片段库 |
| `public/images/` | 装饰性主视觉插画（覆盖同名文件即可换图） |
| `src/styles/tokens.css` | 「墨夜樱 / 素笺樱」全套颜色与字体令牌 |

## 本地预览与构建

```bash title="astro.config.mjs"
npm install
npm run dev      # 本地热更新开发服务器
npm run build    # 构建纯静态产物至 dist/ // [!code ++]
npm run preview  # 预览 dist/ 构建结果
```

## 快捷键与效率交互

- **`⌘K` / `Ctrl+K`**：呼出全局命令面板，即时检索博客、TIL 笔记、项目与快捷命令。
- **`T`**：在页面任意非输入位置按 `T`，快速切换 **墨夜樱（暗色）/ 素笺樱（浅色）** 主题。
- **代码块复制**：博客详情页与 `/notes/` 代码片段均内置语言标与一键复制按钮。

## 新增博客文章

在 `src/content/posts/` 下新建 `.md` 文件：

```markdown
---
title: "我的第一篇正式技术文章"
description: "一句精炼摘要，显示在列表与 SEO meta description 中。"
pubDate: 2027-01-01
category: "后端工程"
tags: ["Go", "SQLite"]
featured: false
placeholder: false
readingMinutes: 6
---
```

将 `placeholder` 改为 `false` 后，正文顶部的占位提示条会自动隐藏。
