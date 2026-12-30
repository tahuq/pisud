# hijub design notes

These design notes explain why hijub keeps its store guard report sorted, small and free of runtime dependencies.

Goal: store guard for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Tar stores Unix permissions and owners that zip usually does not, so this case is handled explicitly.
