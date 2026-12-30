# ragel

ragel is a small TypeScript tool for cron watch on cron schedules: it reads input, reports what it finds, and exits with a clear status code.

ragel: compact cron utility for cron watch (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: some implementations accept seconds as a sixth field and others reject it, and @reboot and other macros are not portable across schedulers.

## Usage

```sh
npx ragel input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Quiet hours spanning midnight need wrap-around logic.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Time zones must be explicit or the host clock decides.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers. Quiet hours spanning midnight need wrap-around logic. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Time zones must be explicit or the host clock decides. Daylight-saving transitions can skip or repeat a scheduled hour.

## Example report

```
ragel: expression 1: warn - some implementations accept seconds as a sixth field and oth
ragel: expression 2: fix - @reboot and other macros are not portable across schedulers
ragel: expression 3: ok - quiet hours spanning midnight need wrap-around logic
ragel: expression 4: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
ragel: expression 5: ok - time zones must be explicit or the host clock decides
ragel: expression 6: fix - daylight-saving transitions can skip or repeat a scheduled h
ragel: expression 7: warn - some implementations accept seconds as a sixth field and oth
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
