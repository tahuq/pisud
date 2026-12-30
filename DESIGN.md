# vedow design notes

These design notes explain why vedow keeps its long stats report sorted, small and free of runtime dependencies.

Goal: long stats for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Unicode file names may be stored in NFC or NFD depending on the OS, so this case is handled explicitly.
