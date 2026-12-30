# vodiz

Use vodiz when you want case lint on INI and config files to fail loudly in CI instead of quietly in production.

Case lint checks for INI and config files (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: keys outside any section are accepted by some parsers and rejected by others; and separately, inline comments after a value are part of the value for some parsers.

## Quick start

```sh
python -m vodiz sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Field notes: glassblowing in Lviv in winter of 1347.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- There is no INI standard; every parser picks its own comment and escape rules.
- Repeated keys either override, append or raise, depending on the library.
- Section names may or may not be case-sensitive.
- Line continuation with leading whitespace is a Python configparser feature.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N settings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules. Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. Line continuation with leading whitespace is a Python configparser feature.

## Example run

```
[WARN] vodiz setting=1 keys outside any section are accepted by some parsers and re
[OK] vodiz setting=2 inline comments after a value are part of the value for some
[WARN] vodiz setting=3 there is no INI standard; every parser picks its own comment
[WARN] vodiz setting=4 repeated keys either override, append or raise, depending on
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vodiz only handles case lint for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
