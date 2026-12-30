# jozoh design notes

These design notes explain why jozoh keeps its retry scan report sorted, small and free of runtime dependencies.

Goals: retry scan for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Header names are case-insensitive but some proxies still mangle them, so the parser treats that case explicitly.
