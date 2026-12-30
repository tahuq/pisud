# vaweb design notes

These design notes explain why vaweb keeps its posix diff report sorted, small and free of runtime dependencies.

Goal: posix diff for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- BCP 47 tags use hyphens while POSIX locales use underscores, so this case is handled explicitly.
