# torow design notes

These design notes explain why torow keeps its etag map report sorted, small and free of runtime dependencies.

Goals: etag map for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Base64 and base64url encodings differ in two characters and padding, so the parser treats that case explicitly.
