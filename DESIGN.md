# rofob design notes

These design notes explain why rofob keeps its first guard report sorted, small and free of runtime dependencies.

Goal: first guard for locale identifiers. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Sorting order depends on locale, not on code point order, so this case is handled explicitly.
