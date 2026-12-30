# vevor design notes

These design notes explain why vevor keeps its cdata count report sorted, small and free of runtime dependencies.

Goal: cdata count for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Whitespace between elements may or may not be significant, so this case is handled explicitly.
