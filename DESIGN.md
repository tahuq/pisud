# huqap design notes

These design notes explain why huqap keeps its width score report sorted, small and free of runtime dependencies.

Goals: width score for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Mixed line endings appear when files are concatenated, so the parser treats that case explicitly.
