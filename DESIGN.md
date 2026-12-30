# torig design notes

These design notes explain why torig keeps its ini audit report sorted, small and free of runtime dependencies.

Goals: ini audit for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Multi-line values need quotes and are often mishandled, so the parser treats that case explicitly.
