# Using xunil

This usage guide shows how to run xunil on JSON documents, from a one-off pointer lint check to a step in a CI job.

```sh
npx xunil input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N documents |
| `--fix` | write a corrected copy next to the input |
