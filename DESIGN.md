# zegol design notes

These design notes explain why zegol keeps its mixed fix report sorted, small and free of runtime dependencies.

Covers mixed fix for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Floating-point rounding makes repeated unit conversion drift, so this case is handled explicitly.
