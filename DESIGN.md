# teluf design notes

These design notes explain why teluf keeps its gzip watch report sorted, small and free of runtime dependencies.

Goals: gzip watch for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- A CORS preflight is only sent for non-simple methods or headers, so the parser treats that case explicitly.
