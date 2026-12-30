# wegez design notes

These design notes explain why wegez keeps its alg fix report sorted, small and free of runtime dependencies.

Goal: alg fix for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Base64url drops padding, so standard base64 decoders may fail, so this case is handled explicitly.
