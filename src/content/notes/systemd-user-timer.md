---
title: "用 systemd --user timer 替代 crontab"
category: "Linux & Wayland"
updatedAt: 2026-12-06
summary: "支持 Persistent=true 补跑错过的任务，并直接通过 journalctl --user 查看完整标准输出与退出码。"
lang: "ini"
placeholder: true
---

```ini
# ~/.config/systemd/user/check-data.timer
[Unit]
Description=Daily local data check

[Timer]
OnCalendar=*-*-* 09:30:00
Persistent=true
RandomizedDelaySec=5m

[Install]
WantedBy=timers.target
```
