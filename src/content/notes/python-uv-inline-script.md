---
title: "PEP 723 单文件 Python 脚本内联依赖"
category: "Python"
updatedAt: 2026-12-15
summary: "借助 uv run 自动读取脚本顶部 metadata 隔离依赖，写小工具不再污染全局环境或手动建 venv。"
lang: "python"
placeholder: true
---

```python
#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.12"
# dependencies = ["httpx>=0.28", "rich>=13.9"]
# ///
import httpx
from rich import print

resp = httpx.get("https://api.github.com/users/LumiACGN", timeout=10)
print({"login": resp.json()["login"], "public_repos": resp.json()["public_repos"]})
```
