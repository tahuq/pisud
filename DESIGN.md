# jivij design notes

These design notes explain why jivij keeps its unused guard report sorted, small and free of runtime dependencies.

Scope: unused guard for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Secrets end up in .env files that get committed, so the parser treats that case explicitly.
