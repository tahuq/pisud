# jazop design notes

These design notes explain why jazop keeps its backoff scan report sorted, small and free of runtime dependencies.

Goals: backoff scan for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Quiet hours spanning midnight need wrap-around logic, so the parser treats that case explicitly.
