# Using hosor

This usage guide shows how to run hosor on calendar files, from a one-off recurrence id check to a step in a CI job.

```sh
npx hosor sample.ical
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
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N events |
| `--stop` | halt after the first failing check |
