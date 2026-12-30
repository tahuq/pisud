Access denied

# rofob

rofob exists because first guard on locale identifiers kept going wrong in our scripts.

First guard checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: fallback chains decide what a user sees when a translation is missing. Example two: number formatting swaps comma and period between locales.

## Quick start

```sh
python -m rofob sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Plural rules vary: some languages have six plural forms.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Script subtags like zh-Hant matter more than region for Chinese.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken locales; they are listed instead.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales. Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese. Sorting order depends on locale, not on code point order.

## Example run

```
[WARN] rofob locale=1 fallback chains decide what a user sees when a translation i
[FIXABLE] rofob locale=2 number formatting swaps comma and period between locales
[OK] rofob locale=3 plural rules vary: some languages have six plural forms
[FIXABLE] rofob locale=4 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] rofob locale=5 script subtags like zh-Hant matter more than region for Chin
[WARN] rofob locale=6 sorting order depends on locale, not on code point order
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rofob only handles first guard for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
