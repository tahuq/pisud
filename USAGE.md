# Using lokir

This usage guide shows how to run lokir on log files, from a one-off level fix check to a step in a CI job.

```sh
npx lokir input.log
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.log"]);
console.log(status);
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N lines |
