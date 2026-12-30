# tawot design notes

These design notes explain why tawot keeps its fold summary report sorted, small and free of runtime dependencies.

Covers fold summary for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The IANA time zone database changes several times a year, so this case is handled explicitly.
