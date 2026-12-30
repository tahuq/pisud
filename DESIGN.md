# raliq design notes

These design notes explain why raliq keeps its lockfile diff report sorted, small and free of runtime dependencies.

Covers lockfile diff for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Pre-release versions sort before the release with the same core version, so this case is handled explicitly.
