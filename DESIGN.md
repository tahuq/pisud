# qazil design notes

These design notes explain why qazil keeps its price sort report sorted, small and free of runtime dependencies.

Goal: price sort for monetary amounts. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Splitting an amount three ways must place the leftover cent somewhere, so this case is handled explicitly.
