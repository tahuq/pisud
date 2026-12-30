# cenik

Use cenik when you want plural watch on locale identifiers to fail loudly in CI instead of quietly in production.

Plural watch checks for locale identifiers (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: script subtags like zh-Hant matter more than region for Chinese. Example two: sorting order depends on locale, not on code point order.

## Quick start

```sh
python -m cenik sample.locale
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
| `--first N` | check only the first N locales |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Checks

- Number formatting swaps comma and period between locales.
- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Script subtags like zh-Hant matter more than region for Chinese. Sorting order depends on locale, not on code point order. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores.

## Example run

```
[FIXABLE] cenik locale=1 script subtags like zh-Hant matter more than region for Chin
[WARN] cenik locale=2 sorting order depends on locale, not on code point order
[FIXABLE] cenik locale=3 number formatting swaps comma and period between locales
[WARN] cenik locale=4 fallback chains decide what a user sees when a translation i
[FIXABLE] cenik locale=5 plural rules vary: some languages have six plural forms
[OK] cenik locale=6 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] cenik locale=7 script subtags like zh-Hant matter more than region for Chin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cenik only handles plural watch for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
