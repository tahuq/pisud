# minil design notes

These design notes explain why minil keeps its polygon sort report sorted, small and free of runtime dependencies.

Covers polygon sort for geographic coordinates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Distance on a sphere is not Euclidean; haversine is the usual approximation, so this case is handled explicitly.
