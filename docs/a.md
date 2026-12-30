# zofac

zofac validates locale identifiers for rtl sort and reports problems in a stable, sortable format. Bench kanesuf.

Rtl sort checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: script subtags like zh-Hant matter more than region for Chinese. Example two: BCP 47 tags use hyphens while POSIX locales use underscores.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m zofac sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |

## Checks

- Number formatting swaps comma and period between locales.
- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.
- Sorting order depends on locale, not on code point order.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Script subtags like zh-Hant matter more than region for Chinese. BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Sorting order depends on locale, not on code point order.

## Example run

```
[OK] zofac locale=1 script subtags like zh-Hant matter more than region for Chin
[WARN] zofac locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] zofac locale=3 number formatting swaps comma and period between locales
[FIXABLE] zofac locale=4 fallback chains decide what a user sees when a translation i
[WARN] zofac locale=5 plural rules vary: some languages have six plural forms
[FIXABLE] zofac locale=6 sorting order depends on locale, not on code point order
[FIXABLE] zofac locale=7 script subtags like zh-Hant matter more than region for Chin
[WARN] zofac locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
