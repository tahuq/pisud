# javup design notes

These design notes explain why javup keeps its store audit report sorted, small and free of runtime dependencies.

Goal: store audit for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- A small archive can expand to a huge size (decompression bombs), so this case is handled explicitly.
