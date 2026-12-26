---
title: "jq 常用筛选与结构重塑单行命令"
category: "Git & Shell"
updatedAt: 2026-12-01
summary: "快速从 GitHub API JSON 列表中挑出非 fork 仓库并重塑为紧凑表格或 JSONL 输出。"
lang: "bash"
placeholder: true
---

```bash
gh api "users/LumiACGN/repos?per_page=30&sort=updated" \
  --jq '.[] | select(.fork | not) | {name, lang: .language, stars: .stargazers_count}'
```
