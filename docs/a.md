# bocoq

Use bocoq when you want case guard on INI and config files to fail loudly in CI instead of quietly in production.

Last updated: March 14, 2018.

Case guard checks for INI and config files (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m bocoq sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: keys outside any section are accepted by some parsers and rejected by others; and separately, there is no INI standard; every parser picks its own comment and escape rules.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Repeated keys either override, append or raise, depending on the library.
- Section names may or may not be case-sensitive.
- Line continuation with leading whitespace is a Python configparser feature.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. There is no INI standard; every parser picks its own comment and escape rules. Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers.

## Example run

```
[OK] bocoq setting=1 keys outside any section are accepted by some parsers and re
[FIXABLE] bocoq setting=2 there is no INI standard; every parser picks its own comment
[FIXABLE] bocoq setting=3 repeated keys either override, append or raise, depending on
[WARN] bocoq setting=4 section names may or may not be case-sensitive
[FIXABLE] bocoq setting=5 line continuation with leading whitespace is a Python config
[WARN] bocoq setting=6 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

bocoq only handles case guard for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
