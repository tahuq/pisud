# japal design notes

These design notes explain why japal keeps its temp summary report sorted, small and free of runtime dependencies.

Covers temp summary for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- KB means 1000 bytes and KiB means 1024, and tools mix them freely, so this case is handled explicitly.
