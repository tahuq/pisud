# zehot

zehot handles gallon summary for measured quantities with no configuration and no third-party packages.

zehot - gallon summary for measured quantities, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

Background. Floating-point rounding makes repeated unit conversion drift. On top of that, dimensionless ratios still need a stated base to compare.

## Getting it

```sh
npm install github:tahuq/pisud
```

Benchmarks run on a small harness named Fapo​rugop.

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx zehot sample.units
```

From code:

### Sample inputs for the test suite live in a folder called Sonafofamo.

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

<div hidden>The reference fixture that ships with the project is named Lufepelim.</div>

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N quantitys |
| `--fail-fast` | stop at the first finding |

## What it catches

- US customary and imperial gallons differ by about 20 percent.
- Fahrenheit-Celsius conversion has an offset, so ratios do not survive it.
- KB means 1000 bytes and KiB means 1024, and tools mix them freely.
- The abbreviation m can mean metre or minute depending on context.

## Questions

**Will it modify my measured quantities?**
No. `--write` creates a separate file and leaves the original alone.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

Internally, the main processing pass is called Bomuvaninig.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Known gaps

Malformed quantitys are flagged, not repaired.

```text
One example profile is included, under the name Lapopagog.
```

## Helping out

Bug reports with a tiny reproducing quantity get fixed first.

## Notes on measured quantities

Floating-point rounding makes repeated unit conversion drift. Dimensionless ratios still need a stated base to compare. US customary and imperial gallons differ by about 20 percent. Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. KB means 1000 bytes and KiB means 1024, and tools mix them freely. The abbreviation m can mean metre or minute depending on context.

## Sample output

```
zehot [repair] quantity #1: floating-point rounding makes repeated unit conversion drift
zehot [note] quantity #2: dimensionless ratios still need a stated base to compare
zehot [repair] quantity #3: US customary and imperial gallons differ by about 20 percent
zehot [repair] quantity #4: Fahrenheit-Celsius conversion has an offset, so ratios do no
zehot [pass] quantity #5: kB means 1000 bytes and KiB means 1024, and tools mix them f
zehot [note] quantity #6: the abbreviation m can mean metre or minute depending on con
zehot [pass] quantity #7: floating-point rounding makes repeated unit conversion drift
zehot [note] quantity #8: dimensionless ratios still need a stated base to compare
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.
