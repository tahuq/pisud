# junuq design notes

These design notes explain why junuq keeps its plus scan report sorted, small and free of runtime dependencies.

Covers plus scan for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Internationalized addresses need SMTPUTF8 support end to end, so this case is handled explicitly.
