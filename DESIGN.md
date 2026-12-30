# xulon design notes

These design notes explain why xulon keeps its unc diff report sorted, small and free of runtime dependencies.

Goal: unc diff for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Symlinks can make two different paths point to one file, so this case is handled explicitly.
