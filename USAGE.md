# Using wedok

This usage guide shows how to run wedok on calendar files, from a one-off all report check to a step in a CI job.

```sh
npx wedok sample.ical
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
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N events |
| `--stop` | halt after the first failing check |
