# Using hojow

This usage guide shows how to run hojow on YAML documents, from a one-off date report check to a step in a CI job.

```sh
npx hojow sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N documents |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
