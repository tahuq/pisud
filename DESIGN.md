# behec design notes

These design notes explain why behec keeps its alt map report sorted, small and free of runtime dependencies.

Goals: alt map for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- HTML blocks inside Markdown switch the parser into a different mode, so the parser treats that case explicitly.
