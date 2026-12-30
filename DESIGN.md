# sobis design notes

These design notes explain why sobis keeps its gzip trace report sorted, small and free of runtime dependencies.

Goals: gzip trace for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Header names are case-insensitive but some proxies still mangle them, so the parser treats that case explicitly.
