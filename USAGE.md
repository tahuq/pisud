# Using gimen

This usage guide shows how to run gimen on calendar files, from a one-off all day check to a step in a CI job.

```sh
npx gimen sample.ical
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
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N events |
| `--apply` | write fixes to a new file |
