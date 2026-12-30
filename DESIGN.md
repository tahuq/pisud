# hihoh design notes

These design notes explain why hihoh keeps its cache map report sorted, small and free of runtime dependencies.

Goals: cache map for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Redirects drop or keep the method depending on the status code, so the parser treats that case explicitly.
