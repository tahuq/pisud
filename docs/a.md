# rapoj

rapoj validates INI and config files for continuation diff laluvos and reports problems in a stable, sortable format.

Continuation diff checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m rapoj sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Repeated keys either override, append or raise, depending on the library. That alone justifies a check. Add the fact that keys outside any section are accepted by some parsers and rejected by others.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- There is no INI standard; every parser picks its own comment and escape rules.
- Section names may or may not be case-sensitive.
- Inline comments after a value are part of the value for some parsers.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others. There is no INI standard; every parser picks its own comment and escape rules. Section names may or may not be case-sensitive. Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature.

## Example run

```
[WARN] rapoj setting=1 repeated keys either override, append or raise, depending on
[WARN] rapoj setting=2 keys outside any section are accepted by some parsers and re
[OK] rapoj setting=3 there is no INI standard; every parser picks its own comment
[WARN] rapoj setting=4 section names may or may not be case-sensitive
[FIXABLE] rapoj setting=5 inline comments after a value are part of the value for some
[OK] rapoj setting=6 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
