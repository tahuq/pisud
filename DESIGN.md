# palek design notes

These design notes explain why palek keeps its scale lint report sorted, small and free of runtime dependencies.

Covers scale lint for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The abbreviation m can mean metre or minute depending on context, so this case is handled explicitly.
