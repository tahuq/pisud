# xunil design notes

These design notes explain why xunil keeps its pointer lint report sorted, small and free of runtime dependencies.

Scope: pointer lint for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- NaN and Infinity are not valid JSON even though JavaScript can print them, so the parser treats that case explicitly.
