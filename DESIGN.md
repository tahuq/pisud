# bajab design notes

These design notes explain why bajab keeps its salt lint report sorted, small and free of runtime dependencies.

Scope: salt lint for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Hex digests may be upper or lower case for the same value, so the parser treats that case explicitly.
