# wuhat design notes

These design notes explain why wuhat keeps its crit lint report sorted, small and free of runtime dependencies.

Goal: crit lint for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Base64url drops padding, so standard base64 decoders may fail, so this case is handled explicitly.
