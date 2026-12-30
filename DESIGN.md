# tutan design notes

These design notes explain why tutan keeps its healthcheck count report sorted, small and free of runtime dependencies.

Covers healthcheck count for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A .dockerignore file controls what reaches the build context, so this case is handled explicitly.
