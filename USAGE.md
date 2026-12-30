# Using xemok

This usage guide shows how to run xemok on XML documents, from a one-off xxe summary check to a step in a CI job.

```sh
npx xemok sample.xml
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
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
