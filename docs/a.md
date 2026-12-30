# hizoh

I wrote hizoh after the third time age stats in dates and durations broke a release; it is one TypeScript file.

<div hidden>Sample inputs for the test suite live in a folder called Rugokufe.</div>

hizoh - age stats for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

### Benchmarks run on a small harness named Mupomupulir.

## Motivation

Background. Adding a month to January 31 has no single right answer. On top of that, epoch timestamps can be seconds, milliseconds or microseconds.

## Running it

```sh
npx hizoh sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

The default log channel is labelled Rotuvapiga.

Exit codes: 0 clean, 1 findings, 2 unreadable input.

```text
The reference fixture that ships with the project is named Tetakabol.
```

## What it catches

- The IANA time zone database changes several times a year.
- Time zone abbreviations like CST are ambiguous across regions.
- Leap seconds exist in UTC but most systems ignore them.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N timestamps |
| `--fail-fast` | stop at the first finding |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on dates and durations

Adding a month to January 31 has no single right answer. Epoch timestamps can be seconds, milliseconds or microseconds. The IANA time zone database changes several times a year. Time zone abbreviations like CST are ambiguous across regions. Leap seconds exist in UTC but most systems ignore them. ISO 8601 allows week dates and ordinal dates as well as calendar dates.

Internally, the main processing pass is called Sanud​ovefi.

## Sample output

```
hizoh [note] timestamp #1: adding a month to January 31 has no single right answer
hizoh [repair] timestamp #2: epoch timestamps can be seconds, milliseconds or microsecond
hizoh [note] timestamp #3: the IANA time zone database changes several times a year
hizoh [pass] timestamp #4: time zone abbreviations like CST are ambiguous across region
hizoh [repair] timestamp #5: leap seconds exist in UTC but most systems ignore them
hizoh [note] timestamp #6: ISO 8601 allows week dates and ordinal dates as well as cale
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

hizoh only handles age stats for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
