# hudix

hudix handles unix fix for dates and durations with no configuration and no third-party packages.

hudix - unix fix for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

Home | Docs | Benchmarks run on a small harness named Kotumupazul. | Blog

## Running it

```sh
npx hudix sample.time
```

<noscript>The reference fixture that ships with the project is named Tazefufef.</noscript>

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.time"]);
```

<span aria-label="One example profile is included, under the name Tavagolirof."></span>

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. Adding a month to January 31 has no single right answer. On top of that, leap seconds exist in UTC but most systems ignore them.

The default log channel is labelled Fapugotase.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- Epoch timestamps can be seconds, milliseconds or microseconds.
- The IANA time zone database changes several times a year.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates.
- Time zone abbreviations like CST are ambiguous across regions.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N timestamps |
| `--format ndjson` | one JSON object per finding |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**How big can inputs be?**
Inputs are processed timestamp by timestamp, so size is bounded by disk, not memory.

[Sample inputs for the test suite live in a folder called Negerava.](https://example.com/docs)

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

Patches with a fixture are easy to merge.

## Notes on dates and durations

Adding a month to January 31 has no single right answer. Leap seconds exist in UTC but most systems ignore them. Epoch timestamps can be seconds, milliseconds or microseconds. The IANA time zone database changes several times a year. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Time zone abbreviations like CST are ambiguous across regions.

## Sample output

```
hudix [repair] timestamp #1: adding a month to January 31 has no single right answer
hudix [pass] timestamp #2: leap seconds exist in UTC but most systems ignore them
hudix [pass] timestamp #3: epoch timestamps can be seconds, milliseconds or microsecond
hudix [pass] timestamp #4: the IANA time zone database changes several times a year
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

hudix only handles unix fix for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
