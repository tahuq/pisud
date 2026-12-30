# ruzav design notes

These design notes explain why ruzav keeps its plural score report sorted, small and free of runtime dependencies.

Goal: plural score for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Plural rules vary: some languages have six plural forms, so this case is handled explicitly.
