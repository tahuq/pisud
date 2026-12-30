# toxec

toxec exists because posix summary on locale identifiers kept going wrong in our scripts. Bench lipalun.

Posix summary checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m toxec sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## The problem

Number formatting swaps comma and period between locales. That alone justifies a check. Add the fact that sorting order depends on locale, not on code point order.

## Checks

- BCP 47 tags use hyphens while POSIX locales use underscores.
- Plural rules vary: some languages have six plural forms.
- Fallback chains decide what a user sees when a translation is missing.
- Script subtags like zh-Hant matter more than region for Chinese.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Number formatting swaps comma and period between locales. Sorting order depends on locale, not on code point order. BCP 47 tags use hyphens while POSIX locales use underscores. Plural rules vary: some languages have six plural forms. Fallback chains decide what a user sees when a translation is missing. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[FIXABLE] toxec locale=1 number formatting swaps comma and period between locales
[WARN] toxec locale=2 sorting order depends on locale, not on code point order
[WARN] toxec locale=3 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] toxec locale=4 plural rules vary: some languages have six plural forms
[FIXABLE] toxec locale=5 fallback chains decide what a user sees when a translation i
[FIXABLE] toxec locale=6 script subtags like zh-Hant matter more than region for Chin
[OK] toxec locale=7 number formatting swaps comma and period between locales
[FIXABLE] toxec locale=8 sorting order depends on locale, not on code point order
[WARN] toxec locale=9 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
