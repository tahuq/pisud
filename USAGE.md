# Using fijam

This usage guide shows how to run fijam on UUIDs and IDs, from a one-off ksuid map check to a step in a CI job.

```sh
npx fijam sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N identifiers |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
