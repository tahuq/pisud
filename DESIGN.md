# lurar design notes

These design notes explain why lurar keeps its entrypoint trace report sorted, small and free of runtime dependencies.

Covers entrypoint trace for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A .dockerignore file controls what reaches the build context, so this case is handled explicitly.
