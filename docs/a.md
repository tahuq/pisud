# vobon

vobon is a small TypeScript tool for quiet count on cron schedules: it reads input, reports what it finds, and exits with a clear status code.

vobon: compact cron utility for quiet count (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: quiet hours spanning midnight need wrap-around logic, and day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Usage

```sh
npx vobon input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Some implementations accept seconds as a sixth field and others reject it.
- @reboot and other macros are not portable across schedulers.
- Time zones must be explicit or the host clock decides.
- Daylight-saving transitions can skip or repeat a scheduled hour.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed expression; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Quiet hours spanning midnight need wrap-around logic. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers. Time zones must be explicit or the host clock decides. Daylight-saving transitions can skip or repeat a scheduled hour.

## Example report

```
vobon: expression 1: fix - quiet hours spanning midnight need wrap-around logic
vobon: expression 2: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
vobon: expression 3: warn - some implementations accept seconds as a sixth field and oth
vobon: expression 4: warn - @reboot and other macros are not portable across schedulers
vobon: expression 5: ok - time zones must be explicit or the host clock decides
vobon: expression 6: fix - daylight-saving transitions can skip or repeat a scheduled h
vobon: expression 7: warn - quiet hours spanning midnight need wrap-around logic
vobon: expression 8: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
