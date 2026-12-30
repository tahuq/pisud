# zaqut design notes

These design notes explain why zaqut keeps its bare report report sorted, small and free of runtime dependencies.

Covers bare report for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Integers are 64-bit, so larger values must be strings, so this case is handled explicitly.
