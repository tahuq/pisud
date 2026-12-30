# qoduj

qoduj exists because crypto audit on monetary amounts kept going wrong in our scripts.

Crypto audit checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m qoduj sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: floating-point arithmetic cannot represent most decimal cents exactly. Example two: rounding rules (half-even vs half-up) change totals.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- A symbol like $ is shared by many currencies.
- Splitting an amount three ways must place the leftover cent somewhere.
- Currencies have different minor units: JPY has none, KWD has three.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Floating-point arithmetic cannot represent most decimal cents exactly. Rounding rules (half-even vs half-up) change totals. ISO 4217 codes change when currencies are redenominated. A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere. Currencies have different minor units: JPY has none, KWD has three.

## Example run

```
[OK] qoduj amount=1 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] qoduj amount=2 rounding rules (half-even vs half-up) change totals
[OK] qoduj amount=3 ISO 4217 codes change when currencies are redenominated
[FIXABLE] qoduj amount=4 a symbol like $ is shared by many currencies
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qoduj only handles crypto audit for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
