# kozix

Use kozix when you want continuation scan on INI and config files to fail loudly in CI instead of quietly in production.

Continuation scan checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m kozix sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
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

- Section names may or may not be case-sensitive.
- Inline comments after a value are part of the value for some parsers.
- Line continuation with leading whitespace is a Python configparser feature.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[FIXABLE] kozix setting=1 repeated keys either override, append or raise, depending on
[FIXABLE] kozix setting=2 keys outside any section are accepted by some parsers and re
[FIXABLE] kozix setting=3 section names may or may not be case-sensitive
[WARN] kozix setting=4 inline comments after a value are part of the value for some
[WARN] kozix setting=5 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kozix only handles continuation scan for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
