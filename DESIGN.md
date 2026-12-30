# hekok design notes

These design notes explain why hekok keeps its asn lint report sorted, small and free of runtime dependencies.

Scope: asn lint for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Leading zeros in dotted IPv4 are octal to some libraries, so the parser treats that case explicitly.
