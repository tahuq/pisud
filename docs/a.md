# kupol

kupol exists because sum watch on monetary amounts kept going wrong in our scripts.

Sum watch checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m kupol sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: splitting an amount three ways must place the leftover cent somewhere; and separately, a symbol like $ is shared by many currencies.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Rounding rules (half-even vs half-up) change totals.
- ISO 4217 codes change when currencies are redenominated.
- Floating-point arithmetic cannot represent most decimal cents exactly.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken amounts; they are listed instead.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

Splitting an amount three ways must place the leftover cent somewhere. A symbol like $ is shared by many currencies. Rounding rules (half-even vs half-up) change totals. ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. Currencies have different minor units: JPY has none, KWD has three.

## Example run

```
[WARN] kupol amount=1 splitting an amount three ways must place the leftover cent 
[OK] kupol amount=2 a symbol like $ is shared by many currencies
[OK] kupol amount=3 rounding rules (half-even vs half-up) change totals
[WARN] kupol amount=4 ISO 4217 codes change when currencies are redenominated
[WARN] kupol amount=5 floating-point arithmetic cannot represent most decimal cent
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kupol only handles sum watch for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
