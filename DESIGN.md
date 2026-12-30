# gowiw design notes

These design notes explain why gowiw keeps its base watch report sorted, small and free of runtime dependencies.

Covers base watch for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Percent-encoding is case-insensitive in hex digits but many tools compare bytes, so this case is handled explicitly.
