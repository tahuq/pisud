# nujah design notes

These design notes explain why nujah keeps its hsts diff report sorted, small and free of runtime dependencies.

Scope: hsts diff for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Header names are case-insensitive but some proxies still mangle them, so the parser treats that case explicitly.
