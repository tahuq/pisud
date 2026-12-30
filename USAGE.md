# Using nizik

This usage guide shows how to run nizik on calendar files, from a one-off recurrence id check to a step in a CI job.

```sh
npx nizik sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N events |
| `--from-stdin` | take input on standard input |
