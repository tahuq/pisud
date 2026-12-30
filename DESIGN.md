# jixan design notes

These design notes explain why jixan keeps its unix sort report sorted, small and free of runtime dependencies.

Covers unix sort for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Epoch timestamps can be seconds, milliseconds or microseconds, so this case is handled explicitly.
