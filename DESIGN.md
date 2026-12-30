# dosol design notes

These design notes explain why dosol keeps its addr audit report sorted, small and free of runtime dependencies.

Covers addr audit for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A valid syntax says nothing about whether the mailbox exists, so this case is handled explicitly.
