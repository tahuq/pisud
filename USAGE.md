# Using hanek

This usage guide shows how to run hanek on calendar files, from a one-off allday lint check to a step in a CI job.

```sh
npx hanek sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N events |
