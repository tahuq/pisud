# qexoq design notes

These design notes explain why qexoq keeps its inline guard report sorted, small and free of runtime dependencies.

Covers inline guard for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Dotted keys and table headers can define the same table in conflicting ways, so this case is handled explicitly.
