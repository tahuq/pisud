# sijob design notes

These design notes explain why sijob keeps its uid guard report sorted, small and free of runtime dependencies.

Goal: uid guard for calendar files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Lines longer than 75 octets must be folded, so this case is handled explicitly.
