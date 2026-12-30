# vifad

vifad exists because include guard on INI and config files kept going wrong in our scripts. Bench mafefev.

Include guard checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: section names may or may not be case-sensitive. Example two: there is no INI standard; every parser picks its own comment and escape rules.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m vifad sample.ini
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
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Checks

- Repeated keys either override, append or raise, depending on the library.
- Line continuation with leading whitespace is a Python configparser feature.
- Inline comments after a value are part of the value for some parsers.
- Keys outside any section are accepted by some parsers and rejected by others.

## Common questions

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules. Repeated keys either override, append or raise, depending on the library. Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers. Keys outside any section are accepted by some parsers and rejected by others.

## Example run

```
[FIXABLE] vifad setting=1 section names may or may not be case-sensitive
[FIXABLE] vifad setting=2 there is no INI standard; every parser picks its own comment
[OK] vifad setting=3 repeated keys either override, append or raise, depending on
[OK] vifad setting=4 line continuation with leading whitespace is a Python config
[FIXABLE] vifad setting=5 inline comments after a value are part of the value for some
[WARN] vifad setting=6 keys outside any section are accepted by some parsers and re
[OK] vifad setting=7 section names may or may not be case-sensitive
[FIXABLE] vifad setting=8 there is no INI standard; every parser picks its own comment
[FIXABLE] vifad setting=9 repeated keys either override, append or raise, depending on
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
