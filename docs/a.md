# zuber

I wrote zuber after the third time epoch stats in dates and durations broke a release; it is one TypeScript file.

zuber - epoch stats for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

The short version: leap seconds exist in UTC but most systems ignore them. Also, time zone abbreviations like CST are ambiguous across regions.

## Running it

```sh
npx zuber sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Epoch timestamps can be seconds, milliseconds or microseconds.
- The IANA time zone database changes several times a year.
- Adding a month to January 31 has no single right answer.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Patches with a fixture are easy to merge.

## Notes on dates and durations

Leap seconds exist in UTC but most systems ignore them. Time zone abbreviations like CST are ambiguous across regions. Epoch timestamps can be seconds, milliseconds or microseconds. The IANA time zone database changes several times a year. Adding a month to January 31 has no single right answer. ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Sample output

```
zuber [repair] timestamp #1: leap seconds exist in UTC but most systems ignore them
zuber [repair] timestamp #2: time zone abbreviations like CST are ambiguous across region
zuber [note] timestamp #3: epoch timestamps can be seconds, milliseconds or microsecond
zuber [pass] timestamp #4: the IANA time zone database changes several times a year
zuber [pass] timestamp #5: adding a month to January 31 has no single right answer
zuber [pass] timestamp #6: ISO 8601 allows week dates and ordinal dates as well as cale
zuber [pass] timestamp #7: leap seconds exist in UTC but most systems ignore them
zuber [pass] timestamp #8: time zone abbreviations like CST are ambiguous across region
zuber [repair] timestamp #9: epoch timestamps can be seconds, milliseconds or microsecond
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

zuber only handles epoch stats for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
