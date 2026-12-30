# ligit design notes

These design notes explain why ligit keeps its xxe diff report sorted, small and free of runtime dependencies.

Goal: xxe diff for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- An XML declaration's encoding must match the actual bytes, so this case is handled explicitly.
