---
title: "niri 窗口浮动与透明度规则模板"
category: "Linux & Wayland"
updatedAt: 2026-12-22
summary: "在 niri config.kdl 中按 app-id 精准匹配浮动弹窗、画中画窗口与圆角裁剪，避免全局副作用。"
lang: "kdl"
placeholder: true
---

```kdl
window-rule {
    match app-id=r#"^(pavucontrol|org\.pulseaudio\.pavucontrol)$"#
    open-floating true
    default-column-width { fixed 720; }
    geometry-corner-radius 12
    clip-to-geometry true
}
```
