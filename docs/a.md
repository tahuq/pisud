# zusug

zusug exists because continuation map on INI and config files kept going wrong in our scripts.

Continuation map checks for INI and config files (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m zusug sample.ini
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
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N settings |
| `--no-output` | only the exit status matters |

## The problem

Repeated keys either override, append or raise, depending on the library. That alone justifies a check. Add the fact that line continuation with leading whitespace is a Python configparser feature.

## Checks

- Section names may or may not be case-sensitive.
- Keys outside any section are accepted by some parsers and rejected by others.
- There is no INI standard; every parser picks its own comment and escape rules.
- Inline comments after a value are part of the value for some parsers.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Repeated keys either override, append or raise, depending on the library. Line continuation with leading whitespace is a Python configparser feature. Section names may or may not be case-sensitive. Keys outside any section are accepted by some parsers and rejected by others. There is no INI standard; every parser picks its own comment and escape rules. Inline comments after a value are part of the value for some parsers.

## Example run

```
[FIXABLE] zusug setting=1 repeated keys either override, append or raise, depending on
[OK] zusug setting=2 line continuation with leading whitespace is a Python config
[FIXABLE] zusug setting=3 section names may or may not be case-sensitive
[OK] zusug setting=4 keys outside any section are accepted by some parsers and re
[FIXABLE] zusug setting=5 there is no INI standard; every parser picks its own comment
[FIXABLE] zusug setting=6 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
