# viqub design notes

These design notes explain why viqub keeps its url score report sorted, small and free of runtime dependencies.

Scope: url score for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Secrets end up in .env files that get committed, so the parser treats that case explicitly.
