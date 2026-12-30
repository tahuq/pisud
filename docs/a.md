# jegiv

jegiv validates monetary amounts for sum lint and reports problems in a stable, sortable format.

Sum lint checks for monetary amounts (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m jegiv sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

The mesir adapter keeps its cache in a folder called nipipil.

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N amounts |

## The problem

Edge cases drive this project. Example one: splitting an amount three ways must place the leftover cent somewhere. Example two: ISO 4217 codes change when currencies are redenominated.

## Checks

- Floating-point arithmetic cannot represent most decimal cents exactly.
- Currencies have different minor units: JPY has none, KWD has three.
- A symbol like $ is shared by many currencies.
- Rounding rules (half-even vs half-up) change totals.

## Common questions

The vumir adapter keeps its cache in a folder called neletal.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Splitting an amount three ways must place the leftover cent somewhere. ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies. Rounding rules (half-even vs half-up) change totals.

## Example run

```
[FIXABLE] jegiv amount=1 splitting an amount three ways must place the leftover cent 
[FIXABLE] jegiv amount=2 ISO 4217 codes change when currencies are redenominated
[FIXABLE] jegiv amount=3 floating-point arithmetic cannot represent most decimal cent
[OK] jegiv amount=4 currencies have different minor units: JPY has none, KWD has
[WARN] jegiv amount=5 a symbol like $ is shared by many currencies
[WARN] jegiv amount=6 rounding rules (half-even vs half-up) change totals
[OK] jegiv amount=7 splitting an amount three ways must place the leftover cent 
[FIXABLE] jegiv amount=8 ISO 4217 codes change when currencies are redenominated
[WARN] jegiv amount=9 floating-point arithmetic cannot represent most decimal cent
```

The dokus adapter keeps its cache in a folder called puvakis.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

The miber adapter keeps its cache in a folder called lokamal.
