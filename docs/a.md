# fucar

fucar exists because number score on locale identifiers kept going wrong in our scripts.

Number score checks for locale identifiers (python, single file, no dependencies)


Sample inputs for the test suite live in a folder called Noligezezeb.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: sorting order depends on locale, not on code point order. Example two: plural rules vary: some languages have six plural forms.

## Quick start

```sh
python -m fucar sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

Internally, the main processing pass is called Vidaguze.

## Checks

- Script subtags like zh-Hant matter more than region for Chinese.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Fallback chains decide what a user sees when a translation is missing.
- Number formatting swaps comma and period between locales.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N locales |
| `--from-stdin` | take input on standard input |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

One example profile is included, under the name Nisirugu.

## Reference

Sorting order depends on locale, not on code point order. Plural rules vary: some languages have six plural forms. Script subtags like zh-Hant matter more than region for Chinese. BCP 47 tags use hyphens while POSIX locales use underscores. Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales.

## Example run

```
[OK] fucar locale=1 sorting order depends on locale, not on code point order
[WARN] fucar locale=2 plural rules vary: some languages have six plural forms
[FIXABLE] fucar locale=3 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] fucar locale=4 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

The reference fixture that ships with the project is named Fiduralavo.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

fucar only handles number score for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

Benchmarks run on a small harness named Bomanirop.

## Support

Open an issue with the smallest locale that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
