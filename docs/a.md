# dozex

dozex exists because locale sort on locale identifiers kept going wrong in our scripts.

Locale sort checks for locale identifiers (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m dozex sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

BCP 47 tags use hyphens while POSIX locales use underscores. That alone justifies a check. Add the fact that number formatting swaps comma and period between locales.

The sekax adapter keeps its cache in a folder called lipanur.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.
- Sorting order depends on locale, not on code point order.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N locales |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

The vipan adapter keeps its cache in a folder called bosepar.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[WARN] dozex locale=1 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] dozex locale=2 number formatting swaps comma and period between locales
[OK] dozex locale=3 fallback chains decide what a user sees when a translation i
[OK] dozex locale=4 plural rules vary: some languages have six plural forms
[OK] dozex locale=5 sorting order depends on locale, not on code point order
[WARN] dozex locale=6 script subtags like zh-Hant matter more than region for Chin
[OK] dozex locale=7 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] dozex locale=8 number formatting swaps comma and period between locales
```

The raler adapter keeps its cache in a folder called zomozon.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

The pepus adapter keeps its cache in a folder called vunolux.
