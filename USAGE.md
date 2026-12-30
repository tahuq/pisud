# Using viwoh

This usage guide shows how to run viwoh on media types, from a one-off text check check to a step in a CI job.

```sh
npx viwoh sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
