# tosaj design notes

These design notes explain why tosaj keeps its iss sort report sorted, small and free of runtime dependencies.

Goal: iss sort for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Alg none must be rejected, or anyone can forge a token, so this case is handled explicitly.
