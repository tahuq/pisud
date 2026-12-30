# Using wicak

This usage guide shows how to run wicak on calendar files, from a one-off alarm scan check to a step in a CI job.

```sh
npx wicak sample.ical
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
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N events |
| `--stop` | halt after the first failing check |
