# ragel design notes

These design notes explain why ragel keeps its cron watch report sorted, small and free of runtime dependencies.

Goals: cron watch for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Daylight-saving transitions can skip or repeat a scheduled hour, so the parser treats that case explicitly.
