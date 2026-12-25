---
title: "niri + Quickshell 折腾手记：为 Clavis Shell 写农历与 AI 用量看板"
description: "梳理 clavis-lunar-calendar 与 clavis-ai-usage 的架构取舍、状态采集思路与无侵入 overlay 安装实践。"
pubDate: 2026-12-20
category: "系统与桌面"
tags: ["niri", "Quickshell", "Linux", "Python"]
featured: true
placeholder: true
readingMinutes: 6
---

> 本文为站点框架的 **占位示例技术文章**，围绕你 GitHub 上的真实仓库 `clavis-lunar-calendar` 与 `clavis-ai-usage` 编写，用于预览代码块高亮、目录跳转与长文排版。正式写作时直接编辑或替换即可。

在 Wayland 平铺合成器下，把日常高频信息安静地收进侧边栏，比在浏览器里常驻五六个监控标签页高效得多。无论是本地农历节气，还是各家 LLM API 的 Token 余额与缓存命中率，只要接口边界清晰，都可以用轻量扩展接入。

## 工程目标与克制原则

给桌面 shell 写扩展时，最重要的是保持低打扰与可回滚：

1. **零多余网络请求**：`clavis-lunar-calendar` 坚持纯本地计算，离线也能给出准确的农历日、二十四节气和法定「休 / 班」角标。
2. **跟随系统色板**：所有前景色与强调色取自主题 token，确保明暗切换一致。
3. **不侵入上游仓库**：通过 overlay + 安装脚本同步补丁，方便上游更新时重新应用。

## 后端采集模型示例（Python）

下面是 `clavis-ai-usage` 风格的快照聚合结构，同时用于验证 **墨夜樱（Catppuccin Mocha）** 与 **素笺樱（Catppuccin Latte）** 两种主题下的 Shiki 代码高亮对比度：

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

### 在 QML 界面层绑定精简字段

界面层只消费格式化后的只读字段，避免在渲染线程里做重计算：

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

跑任何桌面 overlay 同步脚本前，默认提供 `--dry-run` 是最稳妥的工程习惯：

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

后续这里可以继续补充 niri 键位映射表、Quickshell 内存占用排查以及自动化 dotfiles 管理流程。
