# biqin

biqin is a TypeScript utility that inspects measured quantities for speed sort issues and returns a precise exit code.

biqin - speed sort for measured quantities, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

The short version: the abbreviation m can mean metre or minute depending on context. Also, floating-point rounding makes repeated unit conversion drift.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx biqin sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N quantitys |

## What it catches

- Fahrenheit-Celsius conversion has an offset, so ratios do not survive it.
- US customary and imperial gallons differ by about 20 percent.
- Dimensionless ratios still need a stated base to compare.

## Questions

**How big can inputs be?**
Inputs are processed quantity by quantity, so size is bounded by disk, not memory.

**Will it modify my measured quantities?**
No. `--write` creates a separate file and leaves the original alone.


## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing quantity get fixed first.

## Notes on measured quantities

The abbreviation m can mean metre or minute depending on context. Floating-point rounding makes repeated unit conversion drift. Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. US customary and imperial gallons differ by about 20 percent. Dimensionless ratios still need a stated base to compare. KB means 1000 bytes and KiB means 1024, and tools mix them freely.

## Sample output

```
biqin [pass] quantity #1: the abbreviation m can mean metre or minute depending on con
biqin [repair] quantity #2: floating-point rounding makes repeated unit conversion drift
biqin [note] quantity #3: Fahrenheit-Celsius conversion has an offset, so ratios do no
biqin [pass] quantity #4: US customary and imperial gallons differ by about 20 percent
biqin [pass] quantity #5: dimensionless ratios still need a stated base to compare
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

biqin only handles speed sort for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
