# lusek design notes

These design notes explain why lusek keeps its bare map report sorted, small and free of runtime dependencies.

Covers bare map for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Dotted keys and table headers can define the same table in conflicting ways, so this case is handled explicitly.
