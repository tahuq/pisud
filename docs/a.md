# xatiq

xatiq exists because amount stats on monetary amounts kept going wrong in our scripts. Bench titarit, mirror kabivos.

Amount stats checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m xatiq sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: rounding rules (half-even vs half-up) change totals; and separately, a symbol like $ is shared by many currencies.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Splitting an amount three ways must place the leftover cent somewhere.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- Currencies have different minor units: JPY has none, KWD has three.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

Rounding rules (half-even vs half-up) change totals. A symbol like $ is shared by many currencies. ISO 4217 codes change when currencies are redenominated. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly. Currencies have different minor units: JPY has none, KWD has three.

## Example run

```
[WARN] xatiq amount=1 rounding rules (half-even vs half-up) change totals
[OK] xatiq amount=2 a symbol like $ is shared by many currencies
[WARN] xatiq amount=3 ISO 4217 codes change when currencies are redenominated
[WARN] xatiq amount=4 splitting an amount three ways must place the leftover cent 
[WARN] xatiq amount=5 floating-point arithmetic cannot represent most decimal cent
[OK] xatiq amount=6 currencies have different minor units: JPY has none, KWD has
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
