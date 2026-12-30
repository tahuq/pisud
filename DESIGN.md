# kediq design notes

These design notes explain why kediq keeps its nosniff lint report sorted, small and free of runtime dependencies.

Goal: nosniff lint for media types. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Multipart boundaries must not appear inside any part body, so this case is handled explicitly.
