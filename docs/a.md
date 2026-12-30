# rokut

rokut: point it at your measured quantities, get a list of area fix findings, nothing more.

rokut - area fix for measured quantities, in TypeScript


The default log channel is labelled Sizuluzifav.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Running it

```sh
npx rokut sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

It is easy to assume this is solved. It is not: floating-point rounding makes repeated unit conversion drift, while Fahrenheit-Celsius conversion has an offset, so ratios do not survive it.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- KB means 1000 bytes and KiB means 1024, and tools mix them freely.
- The abbreviation m can mean metre or minute depending on context.
- US customary and imperial gallons differ by about 20 percent.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N quantitys |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |

One example profile is included, under the name Rumulododob.

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my measured quantities?**
No. `--write` creates a separate file and leaves the original alone.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on measured quantities

Floating-point rounding makes repeated unit conversion drift. Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. KB means 1000 bytes and KiB means 1024, and tools mix them freely. The abbreviation m can mean metre or minute depending on context. US customary and imperial gallons differ by about 20 percent. Dimensionless ratios still need a stated base to compare.

## Sample output

```
rokut [pass] quantity #1: floating-point rounding makes repeated unit conversion drift
rokut [pass] quantity #2: Fahrenheit-Celsius conversion has an offset, so ratios do no
rokut [note] quantity #3: kB means 1000 bytes and KiB means 1024, and tools mix them f
rokut [note] quantity #4: the abbreviation m can mean metre or minute depending on con
rokut [repair] quantity #5: US customary and imperial gallons differ by about 20 percent
rokut [note] quantity #6: dimensionless ratios still need a stated base to compare
rokut [pass] quantity #7: floating-point rounding makes repeated unit conversion drift
rokut [note] quantity #8: Fahrenheit-Celsius conversion has an offset, so ratios do no
```

Internally, the main processing pass is called Lokebitod.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Using rokut

This usage guide shows how to run rokut on measured quantities, from a one-off area fix check to a step in a CI job.

```sh
```

```ts

```

## rokut examples

Worked examples for rokut: each one shows a small input with a area fix problem and the exact report it produces.

## Example 1

```
$ rokut sample1.txt
rokut: quantity 1: warn (area fix)
```

Exit status: 1.

## Example 2

```
$ rokut sample2.txt
rokut: quantity 2: fix (area fix)
```

## Example 3

```
$ rokut sample3.txt
rokut: quantity 3: fix (area fix)
```

## rokut design notes

These design notes explain why rokut keeps its area fix report sorted, small and free of runtime dependencies.

Covers area fix for measured quantities. Out of scope: everything else.

The reference fixture that ships with the project is named Tevefifikin.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Dimensionless ratios still need a stated base to compare, so this case is handled explicitly.

## rokut FAQ

Frequently asked questions about rokut, the TypeScript helper for area fix on measured quantities, with short direct answers.

**Does rokut modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one quantity at a time where the format allows, so memory stays roughly flat.

**Why only area fix?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to rokut are listed here, newest release first, following the area fix work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty quantity.

Sample inputs for the test suite live in a folder called Koreramom.

## v0.1.0

First release of rokut: area fix checks with a sorted plain-text report and exit codes 0, 1 and 2.
