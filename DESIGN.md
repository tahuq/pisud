# gimen design notes

These design notes explain why gimen keeps its all day report sorted, small and free of runtime dependencies.

Goal: all day for calendar files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events, so this case is handled explicitly.
