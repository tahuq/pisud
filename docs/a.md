# jazop

jazop was first drafted as note k8mh6u. jazop is a small TypeScript tool for backoff scan on cron schedules: it reads input, reports what it finds, and exits with a clear status code.

jazop: compact cron utility for backoff scan (typescript)

```sh
npx jazop input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

Two details cause most bugs here. First, daylight-saving transitions can skip or repeat a scheduled hour. Second, time zones must be explicit or the host clock decides.

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Some implementations accept seconds as a sixth field and others reject it.
- @reboot and other macros are not portable across schedulers.
- Quiet hours spanning midnight need wrap-around logic.

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N expressions |

Locale-specific formats are detected but not converted.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

Daylight-saving transitions can skip or repeat a scheduled hour. Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers. Quiet hours spanning midnight need wrap-around logic.

```
jazop: expression 1: ok - daylight-saving transitions can skip or repeat a scheduled h
jazop: expression 2: fix - time zones must be explicit or the host clock decides
jazop: expression 3: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
jazop: expression 4: warn - some implementations accept seconds as a sixth field and oth
jazop: expression 5: warn - @reboot and other macros are not portable across schedulers
jazop: expression 6: warn - quiet hours spanning midnight need wrap-around logic
jazop: expression 7: warn - daylight-saving transitions can skip or repeat a scheduled h
jazop: expression 8: fix - time zones must be explicit or the host clock decides
```

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.
