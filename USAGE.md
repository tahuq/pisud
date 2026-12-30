# Using jabep

This usage guide shows how to run jabep on TLS certificates, from a one-off hostname report check to a step in a CI job.

```sh
npx jabep sample.tls
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.tls"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--limit N` | inspect at most N certificates |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
