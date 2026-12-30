# hesor

hesor exists because empty watch on INI and config files kept going wrong in our scripts.

Empty watch checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m hesor sample.ini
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

- Line continuation with leading whitespace is a Python configparser feature.
- Section names may or may not be case-sensitive.
- Keys outside any section are accepted by some parsers and rejected by others.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature. Section names may or may not be case-sensitive. Keys outside any section are accepted by some parsers and rejected by others. Repeated keys either override, append or raise, depending on the library.

## Example run

```
[FIXABLE] hesor setting=1 inline comments after a value are part of the value for some
[WARN] hesor setting=2 there is no INI standard; every parser picks its own comment
[OK] hesor setting=3 line continuation with leading whitespace is a Python config
[FIXABLE] hesor setting=4 section names may or may not be case-sensitive
[WARN] hesor setting=5 keys outside any section are accepted by some parsers and re
[WARN] hesor setting=6 repeated keys either override, append or raise, depending on
[OK] hesor setting=7 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
