# winoz design notes

These design notes explain why winoz keeps its currency count report sorted, small and free of runtime dependencies.

Goal: currency count for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Number formatting swaps comma and period between locales, so this case is handled explicitly.
