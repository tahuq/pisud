# cavah design notes

These design notes explain why cavah keeps its field count report sorted, small and free of runtime dependencies.

Goals: field count for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer, so the parser treats that case explicitly.
