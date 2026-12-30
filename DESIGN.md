# rorub design notes

These design notes explain why rorub keeps its footnote audit report sorted, small and free of runtime dependencies.

Goals: footnote audit for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Setext headings (underlined with === or ---) are easy to miss with a regex, so the parser treats that case explicitly.
