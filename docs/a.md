# junub

junub validates locale identifiers for script guard and reports problems in a stable, sortable format.

Script guard checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: BCP 47 tags use hyphens while POSIX locales use underscores. Example two: number formatting swaps comma and period between locales.

## Quick start

```sh
python -m junub sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Sorting order depends on locale, not on code point order.
- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Sorting order depends on locale, not on code point order. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[WARN] junub locale=1 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] junub locale=2 number formatting swaps comma and period between locales
[OK] junub locale=3 sorting order depends on locale, not on code point order
[FIXABLE] junub locale=4 fallback chains decide what a user sees when a translation i
[OK] junub locale=5 plural rules vary: some languages have six plural forms
[OK] junub locale=6 script subtags like zh-Hant matter more than region for Chin
[WARN] junub locale=7 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] junub locale=8 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

junub only handles script guard for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
