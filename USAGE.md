# Using dujej

This usage guide shows how to run dujej on XML documents, from a one-off encoding fix check to a step in a CI job.

```sh
npx dujej sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |
