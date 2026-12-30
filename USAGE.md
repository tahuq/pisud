# Using ponac

This usage guide shows how to run ponac on UUIDs and IDs, from a one-off nil scan check to a step in a CI job.

```sh
npx ponac sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N identifiers |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
