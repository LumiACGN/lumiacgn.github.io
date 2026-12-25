---
title: "零框架实现双主题设计系统：Vanilla CSS 变量与 Shiki 高亮工程实践"
description: "如何不用 TailwindCSS，仅靠原生 CSS Custom Properties、无闪烁引导脚本与 Shiki 变量映射维护双主题静态站。"
pubDate: 2026-12-14
category: "前端与工具"
tags: ["CSS", "Astro", "Shiki", "设计令牌"]
featured: false
placeholder: true
readingMinutes: 5
---

> 本文为 **占位示例技术文章**，记录本站在零 TailwindCSS 前提下落地「墨夜樱 / 素笺樱」双主题架构的实现细节。

给个人站点选样式方案时，Tailwind 很适合快速堆原型，但当页面数量不大、视觉气质高度定制时，模块化原生 CSS 往往更干净、也更经得起长期维护。

## 1. 语义化 Tokens 与单一色系约束

在 `src/styles/tokens.css` 里，所有颜色都以**语义角色**命名，而不是写死十六进制值：

| 语义变量 | 墨夜樱（Dark） | 素笺樱（Light） | 用途 |
| --- | --- | --- | --- |
| `--bg-solid` | `#15141f` | `#faf0f6` | HTML 兜底底色 |
| `--sakura` | `#f5c2e7` | `#c9629a` | 主强调色 / 链接 / 聚焦框 |
| `--mauve` | `#cba6f7` | `#8f63c7` | 辅助语法色 / 键名 / 角标 |
| `--border-outer` | `#3a3949` | `#e9cfe0` | 面板外边框 |
| `--text-primary` | `#f7f0f7` | `#26242f` | 标题与核心可读文本 |

切换主题时不需要替换 CSS 文件，只需要在根元素切换 `data-theme="dark"` 或 `data-theme="light"`，整站配色与氛围 SVG 会同步完成过渡。

## 2. Shiki `defaultColor: false` 双主题映射

Astro 构建时默认给代码 `<span>` 写死行内 `style="color: ..."`，导致暗色/浅色主题很难无缝切换。在 `astro.config.mjs` 中关闭默认颜色并配置双主题：

```js
markdown: {
  shikiConfig: {
    themes: {
      light: 'catppuccin-latte',
      dark: 'catppuccin-mocha',
    },
    defaultColor: false,
  },
}
```

然后在 `src/styles/prose.css` 显式映射 CSS 自定义属性：

```css
[data-theme="dark"] .astro-code span {
  color: var(--shiki-dark);
}

[data-theme="light"] .astro-code span {
  color: var(--shiki-light);
}
```

## 3. 装饰伪元素不要拦截点击

像本站的双发丝线 `.ink-panel::before` 这类纯视觉框线，务必加上 `pointer-events: none;`，否则内部按钮和链接会被透明层挡住无法响应 hover 和点击。
