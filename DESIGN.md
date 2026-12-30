# penat design notes

These design notes explain why penat keeps its exp summary report sorted, small and free of runtime dependencies.

Goal: exp summary for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Base64url drops padding, so standard base64 decoders may fail, so this case is handled explicitly.
