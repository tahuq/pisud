# zusug design notes

These design notes explain why zusug keeps its continuation map report sorted, small and free of runtime dependencies.

Goal: continuation map for INI and config files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline comments after a value are part of the value for some parsers, so this case is handled explicitly.
