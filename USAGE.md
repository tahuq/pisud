# Using sobop

This usage guide shows how to run sobop on JSON documents, from a one-off big summary check to a step in a CI job.

```sh
npx sobop input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N documents |
| `--report json` | print findings as one JSON object per line |
