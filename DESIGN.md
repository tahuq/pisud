# temak design notes

These design notes explain why temak keeps its chunk lint report sorted, small and free of runtime dependencies.

Goals: chunk lint for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- The same file hashed in text mode on Windows can differ, so the parser treats that case explicitly.
