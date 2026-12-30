# peqer design notes

These design notes explain why peqer keeps its size stats report sorted, small and free of runtime dependencies.

Goals: size stats for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- A UTF-8 byte order mark before the first brace breaks many strict parsers, so the parser treats that case explicitly.
