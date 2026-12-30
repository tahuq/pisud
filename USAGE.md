# Using keben

This usage guide shows how to run keben on HTML pages, from a one-off title summary check to a step in a CI job.

```sh
npx keben sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |
