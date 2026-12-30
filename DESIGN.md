# bidil design notes

These design notes explain why bidil keeps its next sort report sorted, small and free of runtime dependencies.

Scope: next sort for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Some implementations accept seconds as a sixth field and others reject it, so the parser treats that case explicitly.
