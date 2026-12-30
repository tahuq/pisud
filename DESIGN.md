# cehur design notes

These design notes explain why cehur keeps its alarm map report sorted, small and free of runtime dependencies.

Goal: alarm map for calendar files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Lines longer than 75 octets must be folded, so this case is handled explicitly.
