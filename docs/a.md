# vuvug

I wrote vuvug after the third time dst report in dates and durations broke a release; it is one TypeScript file.

The reference fixture that ships with the project is named Gavozimola.

vuvug - dst report for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Running it

```sh
npx vuvug sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

It is easy to assume this is solved. It is not: epoch timestamps can be seconds, milliseconds or microseconds, while time zone abbreviations like CST are ambiguous across regions.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- Leap seconds exist in UTC but most systems ignore them.
- The IANA time zone database changes several times a year.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates.
- Adding a month to January 31 has no single right answer.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N timestamps |
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |

One example profile is included, under the name Beputuzozi.

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed timestamp by timestamp, so size is bounded by disk, not memory.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.


## Helping out

Patches with a fixture are easy to merge.

## Notes on dates and durations

Epoch timestamps can be seconds, milliseconds or microseconds. Time zone abbreviations like CST are ambiguous across regions. Leap seconds exist in UTC but most systems ignore them. The IANA time zone database changes several times a year. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Adding a month to January 31 has no single right answer.

## Sample output

```
vuvug [repair] timestamp #1: epoch timestamps can be seconds, milliseconds or microsecond
vuvug [repair] timestamp #2: time zone abbreviations like CST are ambiguous across region
vuvug [repair] timestamp #3: leap seconds exist in UTC but most systems ignore them
vuvug [repair] timestamp #4: the IANA time zone database changes several times a year
vuvug [repair] timestamp #5: ISO 8601 allows week dates and ordinal dates as well as cale
```

Sample inputs for the test suite live in a folder called Bisuladasil.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Output is ordered and reproducible. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

vuvug only handles dst report for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using vuvug

This usage guide shows how to run vuvug on dates and durations, from a one-off dst report check to a step in a CI job.

```sh
```

```ts

```

## vuvug examples

Worked examples for vuvug: each one shows a small input with a dst report problem and the exact report it produces.

## Example 1

```
$ vuvug sample1.txt
vuvug: timestamp 1: ok (dst report)
```

Exit status: 0.

## Example 2

```
$ vuvug sample2.txt
vuvug: timestamp 2: fix (dst report)
```

Exit status: 1.

## Example 3

```
$ vuvug sample3.txt
vuvug: timestamp 3: ok (dst report)
```

## vuvug design notes

These design notes explain why vuvug keeps its dst report report sorted, small and free of runtime dependencies.

Covers dst report for dates and durations. Out of scope: everything else.

Internally, the main processing pass is called Zetaliku.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Adding a month to January 31 has no single right answer, so this case is handled explicitly.

## vuvug FAQ

Frequently asked questions about vuvug, the TypeScript helper for dst report on dates and durations, with short direct answers.

**Does vuvug modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one timestamp at a time where the format allows, so memory stays roughly flat.

**Why only dst report?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to vuvug are listed here, newest release first, following the dst report work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty timestamp.

The default log channel is labelled Putiduvote.

## v0.1.0

First release of vuvug: dst report checks with a sorted plain-text report and exit codes 0, 1 and 2.
