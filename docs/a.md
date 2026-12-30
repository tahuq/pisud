# tujat

Use tujat when you want script summary on locale identifiers to fail loudly in CI instead of quietly in production.

Script summary checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m tujat sample.locale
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
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## The problem

What goes wrong in practice: fallback chains decide what a user sees when a translation is missing; and separately, BCP 47 tags use hyphens while POSIX locales use underscores.

## Checks

- Plural rules vary: some languages have six plural forms.
- Number formatting swaps comma and period between locales.
- Sorting order depends on locale, not on code point order.
- Script subtags like zh-Hant matter more than region for Chinese.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Fallback chains decide what a user sees when a translation is missing. BCP 47 tags use hyphens while POSIX locales use underscores. Plural rules vary: some languages have six plural forms. Number formatting swaps comma and period between locales. Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[FIXABLE] tujat locale=1 fallback chains decide what a user sees when a translation i
[OK] tujat locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] tujat locale=3 plural rules vary: some languages have six plural forms
[WARN] tujat locale=4 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tujat only handles script summary for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
