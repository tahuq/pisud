# zafoq design notes

These design notes explain why zafoq keeps its wal guard report sorted, small and free of runtime dependencies.

Goals: wal guard for SQL statements, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- NULL comparisons need IS NULL, not =, so the parser treats that case explicitly.
