# zuqer design notes

These design notes explain why zuqer keeps its expiry lint report sorted, small and free of runtime dependencies.

Covers expiry lint for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The subject CN is ignored by modern clients when a SAN extension is present, so this case is handled explicitly.
