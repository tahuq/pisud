# kurik design notes

These design notes explain why kurik keeps its sparse report report sorted, small and free of runtime dependencies.

Goal: sparse report for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Entries with ../ in the name can write outside the target directory (zip slip), so this case is handled explicitly.
