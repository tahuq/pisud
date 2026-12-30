# Using sixac

This usage guide shows how to run sixac on checksums and digests, from a one-off token count check to a step in a CI job.

```sh
npx sixac input.hash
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
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
