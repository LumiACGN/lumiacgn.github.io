---
title: "niri + Quickshell 折腾手记：为 Clavis Shell 写农历与 AI 用量看板"
description: "这是一篇框架占位示例文章，用于展示代码高亮、目录跳转、双主题对比与工程笔记排版。"
pubDate: 2026-12-20
category: "桌面折腾"
tags: ["niri", "Quickshell", "Linux", "Python"]
featured: true
placeholder: true
readingMinutes: 6
---

> 本文为站点框架的 **占位示例文章**，内容围绕你 GitHub 上的真实项目 `clavis-lunar-calendar` 与 `clavis-ai-usage` 编写，方便直观预览技术长文排版。正式写作时直接编辑或删除即可。

在 Wayland 平铺合成器里，把日常桌面磨成趁手的「书斋」是一件很有治愈感的事情。无论是农历节气还是各家 API 的 Token 余额，如果能安静地收进侧边栏，就不用在浏览器标签页之间反复横跳。

## 设计目标与克制原则

给桌面 shell 写扩展时，最重要的不是塞满花哨的组件，而是保持低打扰与主题一致：

1. **零多余网络请求**：`clavis-lunar-calendar` 坚持纯本地计算，离线也能给出准确的农历日、二十四节气和法定「休 / 班」角标。
2. **跟随系统色板**：所有前景色与强调色尽量取主题 token，让明暗切换浑然一体。
3. **不侵入上游仓库**：通过 overlay + 安装脚本管理，方便跟着上游更新。

## 后端采集脚本示例（Python）

下面是 `clavis-ai-usage` 风格的聚合思路示意，用来验证本站在 **墨夜樱（Catppuccin Mocha）** 与 **素笺樱（Catppuccin Latte）** 两种模式下的 Shiki 代码高亮对比度：

```python
from dataclasses import dataclass
from datetime import date


@dataclass(frozen=True)
class UsageSnapshot:
    provider: str
    day: date
    input_tokens: int
    cache_hit_tokens: int
    cost_usd: float

    @property
    def cache_ratio(self) -> float:
        if self.input_tokens == 0:
            return 0.0
        return round(self.cache_hit_tokens / self.input_tokens * 100, 1)


def format_badge(snap: UsageSnapshot) -> str:
    return f"{snap.provider}: {snap.cost_usd:.2f} USD · cache {snap.cache_ratio}%"
```

### 在 QML 中消费状态

在界面层，只需绑定精简的字段即可保持丝滑的渲染帧率：

```qml
Text {
    text: modelData.lunarLabel
    color: modelData.isFestival
        ? Theme.primary
        : (modelData.isSolarTerm ? Theme.tertiary : Theme.textSecondary)
    font.pixelSize: 11
    elide: Text.ElideRight
}
```

## 安装器安全检查清单

在跑任何桌面 overlay 同步前，先提供 `--dry-run` 是一个非常舒服的习惯：

```bash
git clone https://github.com/LumiACGN/clavis-lunar-calendar.git
cd clavis-lunar-calendar
./install.sh --dry-run
```

## 小结

| 扩展名 | 核心数据来源 | 关键特性 |
| --- | --- | --- |
| `clavis-lunar-calendar` | 本地历法计算 | 农历、节气、休/班角标、跨零点刷新 |
| `clavis-ai-usage` | `ai-usagebar` / `ccusage` | 多供应商配额、历史堆叠柱状图、缓存命中率 |

后续这里可以替换为你真实踩坑记录过的 niri 键位表、Quickshell 性能排查与 dotfiles 架构图。
