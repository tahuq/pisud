# Using fuqiw

This usage guide shows how to run fuqiw on dates and durations, from a one-off fold scan check to a step in a CI job.

```sh
npx fuqiw sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--limit N` | inspect at most N timestamps |
