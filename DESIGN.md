# sefuv design notes

These design notes explain why sefuv keeps its num diff report sorted, small and free of runtime dependencies.

Scope: num diff for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Mixed line endings appear when files are concatenated, so the parser treats that case explicitly.
