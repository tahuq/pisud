# nabex design notes

These design notes explain why nabex keeps its url scan report sorted, small and free of runtime dependencies.

Scope: url scan for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Export prefixes are accepted by some loaders and not others, so the parser treats that case explicitly.
