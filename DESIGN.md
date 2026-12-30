# wuvet design notes

These design notes explain why wuvet keeps its central sort report sorted, small and free of runtime dependencies.

Goal: central sort for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Entries with ../ in the name can write outside the target directory (zip slip), so this case is handled explicitly.
