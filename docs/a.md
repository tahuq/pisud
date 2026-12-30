# fusuz

Use fusuz when you want invoice sort on monetary amounts to fail loudly in CI instead of quietly in production.

Invoice sort checks for monetary amounts (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m fusuz sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Currencies have different minor units: JPY has none, KWD has three. That alone justifies a check. Add the fact that rounding rules (half-even vs half-up) change totals.

The sifus adapter keeps its cache in a folder called kopuber.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Splitting an amount three ways must place the leftover cent somewhere.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- ISO 4217 codes change when currencies are redenominated.
- A symbol like $ is shared by many currencies.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

The sufas adapter keeps its cache in a folder called garigus.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Currencies have different minor units: JPY has none, KWD has three. Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated. A symbol like $ is shared by many currencies.

## Example run

```
[OK] fusuz amount=1 currencies have different minor units: JPY has none, KWD has
[OK] fusuz amount=2 rounding rules (half-even vs half-up) change totals
[FIXABLE] fusuz amount=3 splitting an amount three ways must place the leftover cent 
[FIXABLE] fusuz amount=4 floating-point arithmetic cannot represent most decimal cent
[OK] fusuz amount=5 ISO 4217 codes change when currencies are redenominated
```

The tenax adapter keeps its cache in a folder called lazadun.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

fusuz only handles invoice sort for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The guris adapter keeps its cache in a folder called senotal.
