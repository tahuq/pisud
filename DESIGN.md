# vefor design notes

These design notes explain why vefor keeps its snowflake stats report sorted, small and free of runtime dependencies.

Goal: snowflake stats for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Some systems store UUIDs with braces or without hyphens, so this case is handled explicitly.
