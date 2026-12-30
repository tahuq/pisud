# kupol design notes

These design notes explain why kupol keeps its half even report sorted, small and free of runtime dependencies.

Goal: half even for monetary amounts. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Currencies have different minor units: JPY has none, KWD has three, so this case is handled explicitly.
