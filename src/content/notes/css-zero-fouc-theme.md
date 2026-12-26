---
title: "静态站零闪烁（Zero-FOUC）双主题解析脚本"
category: "Web & CSS"
updatedAt: 2026-12-11
summary: "在 <head> 中同步读取 URL 参数、localStorage 与系统偏好并写入 data-theme，杜绝暗色页首屏白闪。"
lang: "js"
placeholder: true
---

```js
(() => {
  const q = new URLSearchParams(location.search).get('theme');
  const saved = localStorage.getItem('lumi-theme');
  const theme =
    q === 'dark' || q === 'light' ? q :
    saved === 'dark' || saved === 'light' ? saved :
    matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
})();
```
