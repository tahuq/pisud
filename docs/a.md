# gapud

gapud handles ordinal map for dates and durations with no configuration and no third-party packages.

gapud - ordinal map for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

It is easy to assume this is solved. It is not: epoch timestamps can be seconds, milliseconds or microseconds, while adding a month to January 31 has no single right answer.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx gapud sample.time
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
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N timestamps |

## What it catches

- Leap seconds exist in UTC but most systems ignore them.
- Time zone abbreviations like CST are ambiguous across regions.
- The IANA time zone database changes several times a year.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my dates and durations?**
No. `--write` creates a separate file and leaves the original alone.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on dates and durations

Epoch timestamps can be seconds, milliseconds or microseconds. Adding a month to January 31 has no single right answer. Leap seconds exist in UTC but most systems ignore them. Time zone abbreviations like CST are ambiguous across regions. The IANA time zone database changes several times a year. ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Sample output

```
gapud [pass] timestamp #1: epoch timestamps can be seconds, milliseconds or microsecond
gapud [repair] timestamp #2: adding a month to January 31 has no single right answer
gapud [note] timestamp #3: leap seconds exist in UTC but most systems ignore them
gapud [repair] timestamp #4: time zone abbreviations like CST are ambiguous across region
gapud [note] timestamp #5: the IANA time zone database changes several times a year
gapud [pass] timestamp #6: ISO 8601 allows week dates and ordinal dates as well as cale
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Scope

gapud only handles ordinal map for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
