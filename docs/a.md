# tekil

tekil exists because ledger watch on monetary amounts kept going wrong in our scripts.

Ledger watch checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Floating-point arithmetic cannot represent most decimal cents exactly. That alone justifies a check. Add the fact that ISO 4217 codes change when currencies are redenominated.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m tekil sample.money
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
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N amounts |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Checks

- Rounding rules (half-even vs half-up) change totals.
- Splitting an amount three ways must place the leftover cent somewhere.
- A symbol like $ is shared by many currencies.
- Currencies have different minor units: JPY has none, KWD has three.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.


## Not supported

No automatic repair of broken amounts; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated. Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. A symbol like $ is shared by many currencies. Currencies have different minor units: JPY has none, KWD has three.

## Example run

```
[FIXABLE] tekil amount=1 floating-point arithmetic cannot represent most decimal cent
[OK] tekil amount=2 ISO 4217 codes change when currencies are redenominated
[WARN] tekil amount=3 rounding rules (half-even vs half-up) change totals
[WARN] tekil amount=4 splitting an amount three ways must place the leftover cent 
[OK] tekil amount=5 a symbol like $ is shared by many currencies
[OK] tekil amount=6 currencies have different minor units: JPY has none, KWD has
[FIXABLE] tekil amount=7 floating-point arithmetic cannot represent most decimal cent
[WARN] tekil amount=8 ISO 4217 codes change when currencies are redenominated
[FIXABLE] tekil amount=9 rounding rules (half-even vs half-up) change totals
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
