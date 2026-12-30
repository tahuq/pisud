# bedoj design notes

These design notes explain why bedoj keeps its script subtag report sorted, small and free of runtime dependencies.

Goal: script subtag for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Fallback chains decide what a user sees when a translation is missing, so this case is handled explicitly.
