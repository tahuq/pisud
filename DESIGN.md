# mocil design notes

These design notes explain why mocil keeps its query scan report sorted, small and free of runtime dependencies.

Covers query scan for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Query parameter order is not significant to most servers but breaks naive caching, so this case is handled explicitly.
