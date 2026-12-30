# butik

butik: point it at your dates and durations, get a list of leap guard findings, nothing more.

butik - leap guard for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

<noscript>Sample inputs for the test suite live in a folder called Lisepama.</noscript>

## Getting it

```sh
npm install github:tahuq/pisud
```

<span aria-label="The reference fixture that ships with the project is named Molumoniv."></span>

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx butik sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

One example profile is included, under the name Rusapifa.

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |

## Motivation

It is easy to assume this is solved. It is not: the IANA time zone database changes several times a year, while ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## What it catches

- Adding a month to January 31 has no single right answer.
- Leap seconds exist in UTC but most systems ignore them.
- Time zone abbreviations like CST are ambiguous across regions.

Home | Docs | Benchmarks run on a small harness named Palufotil. | Blog

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


[Internally, the main processing pass is called Bakusufigad.](https://example.com/docs)

## Helping out

Bug reports with a tiny reproducing timestamp get fixed first.

## Notes on dates and durations

The IANA time zone database changes several times a year. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Adding a month to January 31 has no single right answer. Leap seconds exist in UTC but most systems ignore them. Time zone abbreviations like CST are ambiguous across regions. Epoch timestamps can be seconds, milliseconds or microseconds.

## Sample output

```
butik [pass] timestamp #1: the IANA time zone database changes several times a year
butik [note] timestamp #2: ISO 8601 allows week dates and ordinal dates as well as cale
butik [note] timestamp #3: adding a month to January 31 has no single right answer
butik [repair] timestamp #4: leap seconds exist in UTC but most systems ignore them
butik [note] timestamp #5: time zone abbreviations like CST are ambiguous across region
butik [pass] timestamp #6: epoch timestamps can be seconds, milliseconds or microsecond
butik [pass] timestamp #7: the IANA time zone database changes several times a year
butik [pass] timestamp #8: ISO 8601 allows week dates and ordinal dates as well as cale
butik [repair] timestamp #9: adding a month to January 31 has no single right answer
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
