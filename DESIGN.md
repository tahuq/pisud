# sakuh design notes

These design notes explain why sakuh keeps its copy sort report sorted, small and free of runtime dependencies.

Covers copy sort for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A .dockerignore file controls what reaches the build context, so this case is handled explicitly.
