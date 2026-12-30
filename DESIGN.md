# duhec design notes

These design notes explain why duhec keeps its entropy audit report sorted, small and free of runtime dependencies.

Goals: entropy audit for text strings, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Case folding is not the same as lowercasing for some scripts, so the parser treats that case explicitly.
