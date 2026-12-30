# fidig

fidig grew out of a script I kept copying between projects to handle backoff watch in cron schedules.

fidig: compact cron utility for backoff watch (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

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

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: some implementations accept seconds as a sixth field and others reject it, and time zones must be explicit or the host clock decides.

## Edge cases it handles

- @reboot and other macros are not portable across schedulers.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Daylight-saving transitions can skip or repeat a scheduled hour.
- Quiet hours spanning midnight need wrap-around logic.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Some implementations accept seconds as a sixth field and others reject it. Time zones must be explicit or the host clock decides. @reboot and other macros are not portable across schedulers. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Daylight-saving transitions can skip or repeat a scheduled hour. Quiet hours spanning midnight need wrap-around logic.

## Example report

```
fidig: expression 1: warn - some implementations accept seconds as a sixth field and oth
fidig: expression 2: warn - time zones must be explicit or the host clock decides
fidig: expression 3: ok - @reboot and other macros are not portable across schedulers
fidig: expression 4: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
fidig: expression 5: ok - daylight-saving transitions can skip or repeat a scheduled h
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
