# radac design notes

These design notes explain why radac keeps its copy report report sorted, small and free of runtime dependencies.

Covers copy report for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- ADD auto-extracts local tar archives while COPY does not, so this case is handled explicitly.
