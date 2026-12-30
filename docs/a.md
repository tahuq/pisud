# nibew

nibew handles leap score for dates and durations with no configuration and no third-party packages.

nibew - leap score for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx nibew sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |

## Motivation

Background. Time zone abbreviations like CST are ambiguous across regions. On top of that, adding a month to January 31 has no single right answer.

## What it catches

- Leap seconds exist in UTC but most systems ignore them.
- The IANA time zone database changes several times a year.
- Epoch timestamps can be seconds, milliseconds or microseconds.

## Questions

**Will it modify my dates and durations?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**How big can inputs be?**
Inputs are processed timestamp by timestamp, so size is bounded by disk, not memory.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on dates and durations

Time zone abbreviations like CST are ambiguous across regions. Adding a month to January 31 has no single right answer. Leap seconds exist in UTC but most systems ignore them. The IANA time zone database changes several times a year. Epoch timestamps can be seconds, milliseconds or microseconds. ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Sample output

```
nibew [pass] timestamp #1: time zone abbreviations like CST are ambiguous across region
nibew [note] timestamp #2: adding a month to January 31 has no single right answer
nibew [note] timestamp #3: leap seconds exist in UTC but most systems ignore them
nibew [note] timestamp #4: the IANA time zone database changes several times a year
nibew [repair] timestamp #5: epoch timestamps can be seconds, milliseconds or microsecond
nibew [note] timestamp #6: ISO 8601 allows week dates and ordinal dates as well as cale
nibew [repair] timestamp #7: time zone abbreviations like CST are ambiguous across region
nibew [note] timestamp #8: adding a month to January 31 has no single right answer
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Ambiguity is reported, never guessed. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

nibew only handles leap score for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
