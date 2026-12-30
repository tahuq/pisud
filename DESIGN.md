# huzej design notes

These design notes explain why huzej keeps its message map report sorted, small and free of runtime dependencies.

Covers message map for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The local part is case-sensitive by spec but almost never in practice, so this case is handled explicitly.
