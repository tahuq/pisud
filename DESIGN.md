# sohes design notes

These design notes explain why sohes keeps its snowflake lint report sorted, small and free of runtime dependencies.

Goal: snowflake lint for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- The nil UUID (all zeros) often slips through validation, so this case is handled explicitly.
