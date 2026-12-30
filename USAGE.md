# Using sihof

This usage guide shows how to run sihof on checksums and digests, from a one-off chunk score check to a step in a CI job.

```sh
npx sihof input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
