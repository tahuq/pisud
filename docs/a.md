# copuq

copuq exists because ledger fix on monetary amounts kept going wrong in our scripts.

Ledger fix checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m copuq sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N amounts |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## The problem

Rounding rules (half-even vs half-up) change totals. That alone justifies a check. Add the fact that splitting an amount three ways must place the leftover cent somewhere.

## Checks

- Floating-point arithmetic cannot represent most decimal cents exactly.
- ISO 4217 codes change when currencies are redenominated.
- A symbol like $ is shared by many currencies.
- Currencies have different minor units: JPY has none, KWD has three.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated. A symbol like $ is shared by many currencies. Currencies have different minor units: JPY has none, KWD has three.

## Example run

```
[FIXABLE] copuq amount=1 rounding rules (half-even vs half-up) change totals
[OK] copuq amount=2 splitting an amount three ways must place the leftover cent 
[FIXABLE] copuq amount=3 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] copuq amount=4 ISO 4217 codes change when currencies are redenominated
[FIXABLE] copuq amount=5 a symbol like $ is shared by many currencies
[OK] copuq amount=6 currencies have different minor units: JPY has none, KWD has
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
