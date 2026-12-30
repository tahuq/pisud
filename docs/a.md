# kutul

Use kutul when you want escape diff on INI and config files to fail loudly in CI instead of quietly in production.

Escape diff checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m kutul sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: inline comments after a value are part of the value for some parsers. Example two: there is no INI standard; every parser picks its own comment and escape rules.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Section names may or may not be case-sensitive.
- Repeated keys either override, append or raise, depending on the library.
- Line continuation with leading whitespace is a Python configparser feature.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules. Section names may or may not be case-sensitive. Repeated keys either override, append or raise, depending on the library. Line continuation with leading whitespace is a Python configparser feature. Keys outside any section are accepted by some parsers and rejected by others.

## Example run

```
[WARN] kutul setting=1 inline comments after a value are part of the value for some
[FIXABLE] kutul setting=2 there is no INI standard; every parser picks its own comment
[OK] kutul setting=3 section names may or may not be case-sensitive
[FIXABLE] kutul setting=4 repeated keys either override, append or raise, depending on
[WARN] kutul setting=5 line continuation with leading whitespace is a Python config
[OK] kutul setting=6 keys outside any section are accepted by some parsers and re
[OK] kutul setting=7 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
