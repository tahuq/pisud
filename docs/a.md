# najeh

najeh exists because number sort on locale identifiers kept going wrong in our scripts.

Number sort checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m najeh sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

BCP 47 tags use hyphens while POSIX locales use underscores. That alone justifies a check. Add the fact that number formatting swaps comma and period between locales.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.
- Sorting order depends on locale, not on code point order.
- Script subtags like zh-Hant matter more than region for Chinese.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N locales |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[FIXABLE] najeh locale=1 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] najeh locale=2 number formatting swaps comma and period between locales
[WARN] najeh locale=3 fallback chains decide what a user sees when a translation i
[OK] najeh locale=4 plural rules vary: some languages have six plural forms
[OK] najeh locale=5 sorting order depends on locale, not on code point order
[WARN] najeh locale=6 script subtags like zh-Hant matter more than region for Chin
[WARN] najeh locale=7 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] najeh locale=8 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
