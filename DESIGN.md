# qoduj design notes

These design notes explain why qoduj keeps its crypto audit report sorted, small and free of runtime dependencies.

Goal: crypto audit for monetary amounts. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Currencies have different minor units: JPY has none, KWD has three, so this case is handled explicitly.
