---
title: "从 GitHub README 到独立站点：「墨染樱」设计语言延展记录"
description: "拆解如何将 LumiACGN/LumiACGN 的墨夜底、樱枝、霞鹜文楷与 SVG 花瓣提炼为可复用的 Web 设计系统。"
pubDate: 2026-12-12
category: "设计随笔"
tags: ["墨染樱", "CSS", "SVG", "设计规范"]
featured: false
placeholder: true
readingMinutes: 5
---

> 本文为站点框架的 **占位示例文章**，记录了这次把 GitHub 主页规范迁移到 `lumiacgn.github.io` 时的色板与动效取舍。

大多数个人博客看起来像同一套模板换了壁纸，问题通常出在两点：**色系太多**（紫蓝青绿同时上场），以及**动效失控**（满屏粒子与霓虹描边）。

而 `LumiACGN/LumiACGN` 的 `.claude/skills/profile-readme-design/` 已经给出了一条非常清醒的纪律：

> 一主色（樱粉）、一辅助色（紫 / mauve）、一强调色（深樱）——除 hero 与贪吃蛇外的元素都从这套色板取色，不要引入新色系。

## 双主题核心色板对照

| 视觉角色 | 墨夜樱（暗色） | 素笺樱（浅色） |
| --- | --- | --- |
| 页底渐变 | `#1d1c27 → #11101a` | `#fffbfd → #f5e6f0` |
| 主色樱粉 | `#f5c2e7` | `#c9629a` |
| 辅助 mauve | `#cba6f7` | `#8f63c7` |
| 印章深樱 | `#e0799c` | `#d4577f` |
| 正文主色 | `#f7f0f7` | `#26242f` |
| 次要说明 | `#a6adc8` | `#6f6885` |

## 标志性的「双发丝线」面板

无论是 `stage-*.svg` 还是「勇者部六条」卡片，视觉辨识度很大一部分来自**外框沉稳、内框一缕淡樱粉发丝线**的装帧感。转写成 Vanilla CSS 非常简单：

```css
.ink-panel {
  position: relative;
  border: 1.5px solid var(--border-outer);
  border-radius: 18px;
  background: var(--bg-surface);
}

.ink-panel::before {
  content: "";
  position: absolute;
  inset: 7px;
  border-radius: 12px;
  border: 1px solid var(--border-inner-sakura);
  pointer-events: none;
}
```

关键细节是 **`pointer-events: none`**——确保装饰内框永远不会拦截卡片内部链接或按钮的点击。

## 复用同一枚 SVG 樱花瓣

整个站点从 Favicon、分隔线到 Hero 飘落花瓣，都使用完全相同的凹口樱瓣路径：

```xml
<path id="petal" d="M0,10 C-6,6 -9,1 -8,-4 C-7.4,-8 -3.5,-9.5 -1.6,-6.8 C-1,-5.6 1,-5.6 1.6,-6.8 C3.5,-9.5 7.4,-8 8,-4 C9,1 6,6 0,10 Z"/>
```

当全站都克制地使用这一套语言时，不需要堆砌弹窗和花哨特效，也能一眼认出这是「路弥的书斋」。
