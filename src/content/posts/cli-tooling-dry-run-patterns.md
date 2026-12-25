---
title: "编写靠谱的命令行安装器：幂等同步、--dry-run 与退出码设计"
description: "总结写 Linux 桌面扩展与工程 CLI 脚本时常用的安全模式：先规划再落盘、显式备份与可组合退出码。"
pubDate: 2026-12-03
category: "后端工程"
tags: ["CLI", "Python", "Bash", "工程实践"]
featured: false
placeholder: true
readingMinutes: 5
---

> 本文为 **占位示例技术文章**，用来展示工程方法论与脚本代码块的排版效果，可随时替换为你的后端服务、性能优化或排查复盘文章。

很多个人脚本一开始只是「能跑就行」，但只要发到 GitHub 给别人用，或者半年后自己在另一台机器重装系统，有没有 `--dry-run` 和幂等保证，体验差别会非常大。

## 把「计算变更」与「执行写入」分离

一个好维护的 CLI 工具通常会先产出不可变的操作计划列表（Plan），再由开关决定是打印还是落地：

```python
from dataclasses import dataclass
from pathlib import Path
import shutil


@dataclass(frozen=True)
class CopyAction:
    src: Path
    dst: Path


def apply_actions(actions: list[CopyAction], dry_run: bool = False) -> None:
    for act in actions:
        prefix = "[DRY-RUN]" if dry_run else "[APPLY]"
        print(f"{prefix} {act.src} -> {act.dst}")
        if not dry_run:
            act.dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(act.src, act.dst)
```

## Bash 脚本的默认防线

如果入口是 Shell 脚本，建议把这三条写在顶部，并避免裸拼接未引号包裹的路径：

```bash
#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'

die() {
  printf 'error: %s\n' "$*" >&2
  exit 1
}
```

## 退出码约定建议

| 退出码 | 含义 | 调用方处理 |
| --- | --- | --- |
| `0` | 执行成功或无需变更 | 正常继续 |
| `1` | 一般运行时错误 | 中断并输出日志 |
| `2` | 参数或配置校验失败 | 提示 usage / 检查配置 |

这样后续不管接 `systemd --user` 定时器还是 GitHub Actions，都可以稳定感知失败原因。
