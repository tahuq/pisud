# wafom design notes

These design notes explain why wafom keeps its eol count report sorted, small and free of runtime dependencies.

Goals: eol count for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets, so the parser treats that case explicitly.
