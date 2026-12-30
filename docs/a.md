# botaz

botaz exists because case report on INI and config files kept going wrong in our scripts. Bench tokogen.

Case report checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m botaz sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: keys outside any section are accepted by some parsers and rejected by others. Example two: repeated keys either override, append or raise, depending on the library.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Line continuation with leading whitespace is a Python configparser feature.
- Inline comments after a value are part of the value for some parsers.
- There is no INI standard; every parser picks its own comment and escape rules.
- Section names may or may not be case-sensitive.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N settings |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. Repeated keys either override, append or raise, depending on the library. Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules. Section names may or may not be case-sensitive.

## Example run

```
[WARN] botaz setting=1 keys outside any section are accepted by some parsers and re
[WARN] botaz setting=2 repeated keys either override, append or raise, depending on
[FIXABLE] botaz setting=3 line continuation with leading whitespace is a Python config
[WARN] botaz setting=4 inline comments after a value are part of the value for some
[OK] botaz setting=5 there is no INI standard; every parser picks its own comment
[FIXABLE] botaz setting=6 section names may or may not be case-sensitive
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
