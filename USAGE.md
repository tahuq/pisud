# Using hoboc

This usage guide shows how to run hoboc on dates and durations, from a one-off timestamp report check to a step in a CI job.

```sh
npx hoboc sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N timestamps |
| `--fail-fast` | stop at the first finding |
