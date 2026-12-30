# xevag design notes

These design notes explain why xevag keeps its round diff report sorted, small and free of runtime dependencies.

Covers round diff for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- US customary and imperial gallons differ by about 20 percent, so this case is handled explicitly.
