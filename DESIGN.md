# wuneg design notes

These design notes explain why wuneg keeps its merkle score report sorted, small and free of runtime dependencies.

Scope: merkle score for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- SRI strings prefix the algorithm name, which plain digests lack, so the parser treats that case explicitly.
