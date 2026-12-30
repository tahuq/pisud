# Using mokux

This usage guide shows how to run mokux on UUIDs and IDs, from a one-off collision sort check to a step in a CI job.

```sh
npx mokux sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
