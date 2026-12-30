# Using fidig

This usage guide shows how to run fidig on cron schedules, from a one-off backoff watch check to a step in a CI job.

```sh
npx fidig input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N expressions |
| `--stdin` | read from standard input instead of a file |
