# lohip design notes

These design notes explain why lohip keeps its text check report sorted, small and free of runtime dependencies.

Goal: text check for image metadata. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Metadata can leak location and device details when images are shared, so this case is handled explicitly.
