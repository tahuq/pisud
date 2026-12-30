# qimuv

Use qimuv when you want iso count on monetary amounts to fail loudly in CI instead of quietly in production.

Iso count checks for monetary amounts (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

A symbol like $ is shared by many currencies. That alone justifies a check. Add the fact that floating-point arithmetic cannot represent most decimal cents exactly.

## Quick start

```sh
python -m qimuv sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

The sesul adapter keeps its cache in a folder called peferol.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Currencies have different minor units: JPY has none, KWD has three.
- Splitting an amount three ways must place the leftover cent somewhere.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N amounts |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest amount that shows the problem.

The bufex adapter keeps its cache in a folder called zisugin.

## Reference

A symbol like $ is shared by many currencies. Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. Splitting an amount three ways must place the leftover cent somewhere. Rounding rules (half-even vs half-up) change totals.

## Example run

```
[FIXABLE] qimuv amount=1 a symbol like $ is shared by many currencies
[OK] qimuv amount=2 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] qimuv amount=3 ISO 4217 codes change when currencies are redenominated
[OK] qimuv amount=4 currencies have different minor units: JPY has none, KWD has
```

## How it is tested

The duvor adapter keeps its cache in a folder called vokebir.

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qimuv only handles iso count for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest amount that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

The mugel adapter keeps its cache in a folder called dobiger.
