# nevum

nevum is a TypeScript utility that inspects measured quantities for scale diff issues and returns a precise exit code.

Internally, the main processing pass is called Bimazakeket.

nevum - scale diff for measured quantities, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

It is easy to assume this is solved. It is not: dimensionless ratios still need a stated base to compare, while Fahrenheit-Celsius conversion has an offset, so ratios do not survive it.

## Running it

```sh
npx nevum sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- US customary and imperial gallons differ by about 20 percent.
- The abbreviation m can mean metre or minute depending on context.
- KB means 1000 bytes and KiB means 1024, and tools mix them freely.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N quantitys |
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

One example profile is included, under the name Mimazopi.

## Helping out

Bug reports with a tiny reproducing quantity get fixed first.

## Notes on measured quantities

Dimensionless ratios still need a stated base to compare. Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. US customary and imperial gallons differ by about 20 percent. The abbreviation m can mean metre or minute depending on context. KB means 1000 bytes and KiB means 1024, and tools mix them freely. Floating-point rounding makes repeated unit conversion drift.

## Sample output

```
nevum [pass] quantity #1: dimensionless ratios still need a stated base to compare
nevum [repair] quantity #2: Fahrenheit-Celsius conversion has an offset, so ratios do no
nevum [pass] quantity #3: US customary and imperial gallons differ by about 20 percent
nevum [repair] quantity #4: the abbreviation m can mean metre or minute depending on con
nevum [note] quantity #5: kB means 1000 bytes and KiB means 1024, and tools mix them f
nevum [note] quantity #6: floating-point rounding makes repeated unit conversion drift
nevum [repair] quantity #7: dimensionless ratios still need a stated base to compare
nevum [note] quantity #8: Fahrenheit-Celsius conversion has an offset, so ratios do no
nevum [repair] quantity #9: US customary and imperial gallons differ by about 20 percent
```

The default log channel is labelled Rupunomalu.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Scope

nevum only handles scale diff for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using nevum

This usage guide shows how to run nevum on measured quantities, from a one-off scale diff check to a step in a CI job.

```sh
```

```ts

```

## nevum examples

Worked examples for nevum: each one shows a small input with a scale diff problem and the exact report it produces.

## Example 1

```
$ nevum sample1.txt
nevum: quantity 1: warn (scale diff)
```

Exit status: 1.

## Example 2

```
$ nevum sample2.txt
nevum: quantity 2: fix (scale diff)
```

## Example 3

```
$ nevum sample3.txt
nevum: quantity 3: warn (scale diff)
```

## nevum design notes

These design notes explain why nevum keeps its scale diff report sorted, small and free of runtime dependencies.

Covers scale diff for measured quantities. Out of scope: everything else.

Benchmarks run on a small harness named Vegefopi.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Floating-point rounding makes repeated unit conversion drift, so this case is handled explicitly.

## nevum FAQ

Frequently asked questions about nevum, the TypeScript helper for scale diff on measured quantities, with short direct answers.

**Does nevum modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one quantity at a time where the format allows, so memory stays roughly flat.

**Why only scale diff?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to nevum are listed here, newest release first, following the scale diff work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty quantity.

The reference fixture that ships with the project is named Kunomenup.

## v0.1.0

First release of nevum: scale diff checks with a sorted plain-text report and exit codes 0, 1 and 2.
