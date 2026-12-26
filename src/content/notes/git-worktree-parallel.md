---
title: "用 git worktree 并行处理修复分支"
category: "Git & Shell"
updatedAt: 2026-12-19
summary: "无需频繁 stash 或切换分支，直接把 hotfix 分支检出到相邻目录并行排查与跑测试。"
lang: "bash"
placeholder: true
---

```bash
# 在上级目录创建独立工作区并切出修复分支
git worktree add ../repo-hotfix -b fix/token-refresh main

# 查看当前挂载的所有 worktree
git worktree list

# 合并完成后安全清理
git worktree remove ../repo-hotfix
```
