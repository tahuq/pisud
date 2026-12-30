# kojiz design notes

These design notes explain why kojiz keeps its trailing report report sorted, small and free of runtime dependencies.

Goal: trailing report for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Path length limits differ between systems and APIs, so this case is handled explicitly.
