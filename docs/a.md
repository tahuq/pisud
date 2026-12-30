# fihil

fihil validates INI and config files for include report and reports problems in a stable, sortable format.

Include report checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: keys outside any section are accepted by some parsers and rejected by others. Example two: there is no INI standard; every parser picks its own comment and escape rules.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m fihil sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Checks

- Line continuation with leading whitespace is a Python configparser feature.
- Section names may or may not be case-sensitive.
- Repeated keys either override, append or raise, depending on the library.
- Inline comments after a value are part of the value for some parsers.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature. Section names may or may not be case-sensitive. Repeated keys either override, append or raise, depending on the library. Inline comments after a value are part of the value for some parsers.

## Example run

```
[WARN] fihil setting=1 keys outside any section are accepted by some parsers and re
[FIXABLE] fihil setting=2 there is no INI standard; every parser picks its own comment
[WARN] fihil setting=3 line continuation with leading whitespace is a Python config
[FIXABLE] fihil setting=4 section names may or may not be case-sensitive
[WARN] fihil setting=5 repeated keys either override, append or raise, depending on
[WARN] fihil setting=6 inline comments after a value are part of the value for some
[WARN] fihil setting=7 keys outside any section are accepted by some parsers and re
[FIXABLE] fihil setting=8 there is no INI standard; every parser picks its own comment
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## savek

This repository holds savek, a dependency-free TypeScript helper that makes unused lint on environment files predictable.

savek only handles unused lint for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## cusow

Use cusow when you want region audit on locale identifiers to fail loudly in CI instead of quietly in production.

Script subtags like zh-Hant matter more than region for Chinese. That alone justifies a check. Add the fact that BCP 47 tags use hyphens while POSIX locales use underscores.

- Number formatting swaps comma and period between locales.
- Plural rules vary: some languages have six plural forms.
- Fallback chains decide what a user sees when a translation is missing.
- Sorting order depends on locale, not on code point order.

Script subtags like zh-Hant matter more than region for Chinese. BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Plural rules vary: some languages have six plural forms. Fallback chains decide what a user sees when a translation is missing. Sorting order depends on locale, not on code point order.

## tugew

Use tugew when you want allday stats on calendar files to fail loudly in CI instead of quietly in production.

Lines longer than 75 octets must be folded. That alone justifies a check. Add the fact that recurrence rules with time zones expand differently across DST changes.

- VTIMEZONE blocks can disagree with the current IANA rules.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- UID collisions make clients merge unrelated events.
- All-day events use DATE values, not midnight date-times.

Lines longer than 75 octets must be folded. Recurrence rules with time zones expand differently across DST changes. VTIMEZONE blocks can disagree with the current IANA rules. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. UID collisions make clients merge unrelated events. All-day events use DATE values, not midnight date-times.

## qarow

I wrote qarow after the third time signal sort in Dockerfiles broke a release; it is one Python file.

qarow only handles signal sort for Dockerfiles. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## jaxeg

jaxeg: point it at your geographic coordinates, get a list of route stats findings, nothing more.

jaxeg only handles route stats for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
