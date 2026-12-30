# nimul design notes

These design notes explain why nimul keeps its smart score report sorted, small and free of runtime dependencies.

Goals: smart score for text strings, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Grapheme clusters, not code points, are what users see as characters, so the parser treats that case explicitly.
