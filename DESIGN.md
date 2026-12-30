# neqoz design notes

These design notes explain why neqoz keeps its missing sort report sorted, small and free of runtime dependencies.

Goal: missing sort for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Number formatting swaps comma and period between locales, so this case is handled explicitly.
