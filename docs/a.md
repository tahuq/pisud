# lubim

lubim grew out of a script I kept copying between projects to handle dow sort in cron schedules.

lubim: compact cron utility for dow sort (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
npx lubim input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because @reboot and other macros are not portable across schedulers. A related trap is that some implementations accept seconds as a sixth field and others reject it.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Quiet hours spanning midnight need wrap-around logic.
- Time zones must be explicit or the host clock decides.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

@reboot and other macros are not portable across schedulers. Some implementations accept seconds as a sixth field and others reject it. Quiet hours spanning midnight need wrap-around logic. Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Daylight-saving transitions can skip or repeat a scheduled hour.

## Example report

```
lubim: expression 1: ok - @reboot and other macros are not portable across schedulers
lubim: expression 2: fix - some implementations accept seconds as a sixth field and oth
lubim: expression 3: fix - quiet hours spanning midnight need wrap-around logic
lubim: expression 4: fix - time zones must be explicit or the host clock decides
lubim: expression 5: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
lubim: expression 6: ok - daylight-saving transitions can skip or repeat a scheduled h
lubim: expression 7: fix - @reboot and other macros are not portable across schedulers
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
