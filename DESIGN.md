# guqin design notes

These design notes explain why guqin keeps its hidden trace report sorted, small and free of runtime dependencies.

Goal: hidden trace for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Path length limits differ between systems and APIs, so this case is handled explicitly.
