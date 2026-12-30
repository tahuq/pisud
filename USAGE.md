# Using beweb

This usage guide shows how to run beweb on DNS records, from a one-off zone guard check to a step in a CI job.

```sh
npx beweb sample.dns
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.dns"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N records |
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
