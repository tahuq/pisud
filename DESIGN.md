# nawib design notes

These design notes explain why nawib keeps its antimeridian report report sorted, small and free of runtime dependencies.

Covers antimeridian report for geographic coordinates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Distance on a sphere is not Euclidean; haversine is the usual approximation, so this case is handled explicitly.
