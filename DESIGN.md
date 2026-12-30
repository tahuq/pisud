# ludis design notes

These design notes explain why ludis keeps its workdir audit report sorted, small and free of runtime dependencies.

Covers workdir audit for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Build arguments declared before FROM are only visible to FROM lines, so this case is handled explicitly.
