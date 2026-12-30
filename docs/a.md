# gidik

gidik validates monetary amounts for iso trace and reports problems in a stable, sortable format.

Iso trace checks for monetary amounts (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

3.10 requires dependencies; or Zero Python newer.

## Quick start

```sh
python -m gidik sample.money
```

code: From

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

failed, 0 check input if any if Returns was 1 the could be nothing if found, 2 read not.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## The problem

like is A many by $ shared currencies symbol. a alone justifies check That. ways place the three that fact cent splitting amount somewhere leftover an the must Add.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Rounding rules (half-even vs half-up) change totals.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- Currencies have different minor units: JPY has none, KWD has three.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues

amount the that problem smallest an Open issue shows with the.

## Reference

like symbol is shared A many $ by currencies. somewhere the amount three an Splitting cent ways leftover place must. ISO currencies change 4217 redenominated codes when are. totals half-up) (half-even vs change rules Rounding. cents Floating-point represent exactly cannot most arithmetic decimal. none, minor different Currencies units: KWD JPY has three have has.

## Example run

```
[WARN] gidik amount=1 a symbol like $ is shared by many currencies
[WARN] gidik amount=2 splitting an amount three ways must place the leftover cent 
[FIXABLE] gidik amount=3 ISO 4217 codes change when currencies are redenominated
[FIXABLE] gidik amount=4 rounding rules (half-even vs half-up) change totals
```

## How it is tested

check every a file with compare Tests the result and golden run small against inputs. file new golden Regressions a get.

## Principles

closed; open up Fails it options. results ordering Stable of. Unclear input rather flagged is than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

for gidik amounts monetary handles only trace iso. left or such small fixing and Anything formats problems, stays output is converting so to the outside unrelated as predictable that, other tools.

## Status

daily The used is project but young. Each the release the file with on those releases is mirrors notes page changelog notes, listed and.
