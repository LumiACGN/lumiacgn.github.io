---
title: "站点使用与内容替换指南（快速上手占位框架）"
description: "如何增删 Markdown 文章、修改项目与二次元画廊数据、替换本地插画，以及发布到 lumiacgn.github.io。"
pubDate: 2026-11-15
category: "站点指南"
tags: ["Astro", "GitHub Pages", "指南"]
featured: false
placeholder: true
readingMinutes: 3
---

> 这篇指南会在你正式接管站点前留在列表里；替换完所有占位内容后，可以随时删除它。

整个站点的结构非常直白：**内容与数据全部集中在 `src/content/` 与 `src/data/`，样式全在手写的 `src/styles/` 里**，没有复杂的黑盒配置。

## 常用目录速查

| 路径 | 用途 |
| --- | --- |
| `src/content/posts/*.md` | 博客文章与笔记（新增 `.md` 文件即自动生成页面、RSS 与搜索索引） |
| `src/data/site.ts` | 站点标题、副标题、导航、题词三句、勇者部六条与妹控二十条 |
| `src/data/projects.ts` | 「造物」页与首页展示的开源项目 / dotfiles 列表 |
| `src/data/acgn.ts` | 「二次元」画廊、本命人物志与追番 / Galgame 手账 |
| `public/images/` | 本地插画素材（替换同名图片或修改 `src/data/acgn.ts` 即可） |
| `src/styles/tokens.css` | 「墨夜樱 / 素笺樱」全套颜色与字体令牌 |

## 本地预览与构建

```bash
npm install
npm run dev      # 本地热更新预览
npm run build    # 构建静态产物至 dist/
```

## 新增一篇文章

在 `src/content/posts/` 下新建例如 `my-first-note.md`：

```markdown
---
title: "我的第一篇正式笔记"
description: "一句简洁的摘要，会显示在目录行与 SEO 描述里。"
pubDate: 2027-01-01
category: "工程笔记"
tags: ["Rust", "CLI"]
featured: false
placeholder: false
readingMinutes: 5
---

正文支持完整的 Markdown、表格与 Shiki 双主题代码高亮。
```

把 `placeholder` 设为 `false` 后，文章顶部的占位提示框会自动消失。

## 发布到 GitHub Pages

当前 `https://lumiacgn.github.io/` 还没有对应的 `LumiACGN/lumiacgn.github.io` 仓库（旧仓库已更名为 `fefw-wiki`）。推送前只需：

1. 在 GitHub 上新建公开仓库 **`LumiACGN/lumiacgn.github.io`**；
2. 将本地仓库关联为 `origin` 并推送到 `main`；
3. 在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**，仓库自带的 `.github/workflows/deploy.yml` 会自动构建并部署。
