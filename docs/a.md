# xemav

xemav exists because sec diff on INI and config files kept going wrong in our scripts.

Sec diff checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m xemav sample.ini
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
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## The problem

Keys outside any section are accepted by some parsers and rejected by others. That alone justifies a check. Add the fact that section names may or may not be case-sensitive.

## Checks

- Line continuation with leading whitespace is a Python configparser feature.
- There is no INI standard; every parser picks its own comment and escape rules.
- Repeated keys either override, append or raise, depending on the library.
- Inline comments after a value are part of the value for some parsers.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. Line continuation with leading whitespace is a Python configparser feature. There is no INI standard; every parser picks its own comment and escape rules. Repeated keys either override, append or raise, depending on the library. Inline comments after a value are part of the value for some parsers.

## Example run

```
[FIXABLE] xemav setting=1 keys outside any section are accepted by some parsers and re
[WARN] xemav setting=2 section names may or may not be case-sensitive
[FIXABLE] xemav setting=3 line continuation with leading whitespace is a Python config
[FIXABLE] xemav setting=4 there is no INI standard; every parser picks its own comment
[WARN] xemav setting=5 repeated keys either override, append or raise, depending on
[FIXABLE] xemav setting=6 inline comments after a value are part of the value for some
[OK] xemav setting=7 keys outside any section are accepted by some parsers and re
[FIXABLE] xemav setting=8 section names may or may not be case-sensitive
[FIXABLE] xemav setting=9 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
