# vaweb

vaweb exists because posix diff on locale identifiers kept going wrong in our scripts.

Posix diff checks for locale identifiers (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: sorting order depends on locale, not on code point order; and separately, script subtags like zh-Hant matter more than region for Chinese.

## Quick start

```sh
python -m vaweb sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.
- Number formatting swaps comma and period between locales.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores.

## Example run

```
[WARN] vaweb locale=1 sorting order depends on locale, not on code point order
[WARN] vaweb locale=2 script subtags like zh-Hant matter more than region for Chin
[WARN] vaweb locale=3 fallback chains decide what a user sees when a translation i
[WARN] vaweb locale=4 plural rules vary: some languages have six plural forms
[WARN] vaweb locale=5 number formatting swaps comma and period between locales
[WARN] vaweb locale=6 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vaweb only handles posix diff for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest locale that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
