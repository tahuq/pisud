# maqah design notes

These design notes explain why maqah keeps its delim fix report sorted, small and free of runtime dependencies.

Goals: delim fix for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- RFC 4180 is followed loosely; quoted newlines inside fields are common, so the parser treats that case explicitly.
