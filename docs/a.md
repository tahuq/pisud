# pacim

Use pacim when you want number fix on locale identifiers to fail loudly in CI instead of quietly in production.

Number fix checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m pacim sample.locale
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
| `--apply` | write fixes to a new file |

## The problem

What goes wrong in practice: script subtags like zh-Hant matter more than region for Chinese; and separately, sorting order depends on locale, not on code point order.

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.
- Number formatting swaps comma and period between locales.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Script subtags like zh-Hant matter more than region for Chinese. Sorting order depends on locale, not on code point order. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores.

## Example run

```
[WARN] pacim locale=1 script subtags like zh-Hant matter more than region for Chin
[OK] pacim locale=2 sorting order depends on locale, not on code point order
[WARN] pacim locale=3 fallback chains decide what a user sees when a translation i
[WARN] pacim locale=4 plural rules vary: some languages have six plural forms
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

pacim only handles number fix for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
