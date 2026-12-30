# salul design notes

These design notes explain why salul keeps its snowflake scan report sorted, small and free of runtime dependencies.

Goal: snowflake scan for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Uppercase and lowercase hex forms denote the same UUID, so this case is handled explicitly.
