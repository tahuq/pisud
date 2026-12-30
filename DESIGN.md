# zazil design notes

These design notes explain why zazil keeps its rate audit report sorted, small and free of runtime dependencies.

Covers rate audit for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Floating-point rounding makes repeated unit conversion drift, so this case is handled explicitly.
