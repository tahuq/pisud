# qonuh

qonuh validates INI and config files for include sort and reports problems in a stable, sortable format.

Include sort checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m qonuh sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## The problem

Edge cases drive this project. Example one: inline comments after a value are part of the value for some parsers. Example two: line continuation with leading whitespace is a Python configparser feature.

## Checks

- There is no INI standard; every parser picks its own comment and escape rules.
- Section names may or may not be case-sensitive.
- Keys outside any section are accepted by some parsers and rejected by others.
- Repeated keys either override, append or raise, depending on the library.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads settings incrementally, so memory use stays low.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature. There is no INI standard; every parser picks its own comment and escape rules. Section names may or may not be case-sensitive. Keys outside any section are accepted by some parsers and rejected by others. Repeated keys either override, append or raise, depending on the library.

## Example run

```
[WARN] qonuh setting=1 inline comments after a value are part of the value for some
[OK] qonuh setting=2 line continuation with leading whitespace is a Python config
[WARN] qonuh setting=3 there is no INI standard; every parser picks its own comment
[WARN] qonuh setting=4 section names may or may not be case-sensitive
[OK] qonuh setting=5 keys outside any section are accepted by some parsers and re
[WARN] qonuh setting=6 repeated keys either override, append or raise, depending on
[WARN] qonuh setting=7 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
