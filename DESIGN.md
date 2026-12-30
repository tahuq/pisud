# pogiz design notes

These design notes explain why pogiz keeps its named lint report sorted, small and free of runtime dependencies.

Covers named lint for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- WCAG contrast uses relative luminance, not perceived lightness, so this case is handled explicitly.
