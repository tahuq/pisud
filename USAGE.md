# Using nugif

This usage guide shows how to run nugif on HTML pages, from a one-off meta report check to a step in a CI job.

```sh
npx nugif sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |
