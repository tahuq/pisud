# hosin design notes

These design notes explain why hosin keeps its crc32 watch report sorted, small and free of runtime dependencies.

Scope: crc32 watch for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Hex digests may be upper or lower case for the same value, so the parser treats that case explicitly.
