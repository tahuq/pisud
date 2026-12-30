# poced design notes

These design notes explain why poced keeps its dnssec lint report sorted, small and free of runtime dependencies.

Covers dnssec lint for DNS records. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- SPF allows at most 10 DNS lookups during evaluation, so this case is handled explicitly.
