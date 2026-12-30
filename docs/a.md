# sijoq

sijoq validates INI and config files for global lint and reports problems in a stable, sortable format.

Global lint checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Inline comments after a value are part of the value for some parsers. That alone justifies a check. Add the fact that line continuation with leading whitespace is a Python configparser feature.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m sijoq sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N settings |
| `--apply` | write fixes to a new file |

## Checks

- Repeated keys either override, append or raise, depending on the library.
- Keys outside any section are accepted by some parsers and rejected by others.
- Section names may or may not be case-sensitive.

## Common questions

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

No automatic repair of broken settings; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature. Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[WARN] sijoq setting=1 inline comments after a value are part of the value for some
[FIXABLE] sijoq setting=2 line continuation with leading whitespace is a Python config
[OK] sijoq setting=3 repeated keys either override, append or raise, depending on
[FIXABLE] sijoq setting=4 keys outside any section are accepted by some parsers and re
[FIXABLE] sijoq setting=5 section names may or may not be case-sensitive
[WARN] sijoq setting=6 there is no INI standard; every parser picks its own comment
[WARN] sijoq setting=7 inline comments after a value are part of the value for some
[OK] sijoq setting=8 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
