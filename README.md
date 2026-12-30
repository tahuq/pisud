# kojiz

kojiz validates file paths for trailing report and reports problems in a stable, sortable format.

Trailing report checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m kojiz sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N paths |

## The problem

Unicode file names may be stored in NFC or NFD depending on the OS. That alone justifies a check. Add the fact that symlinks can make two different paths point to one file.

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Windows accepts both slashes but some APIs only one.
- Case-insensitive file systems make Readme.md and README.md collide.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs.

## Example run

```
[OK] kojiz path=1 Unicode file names may be stored in NFC or NFD depending on 
[OK] kojiz path=2 symlinks can make two different paths point to one file
[OK] kojiz path=3 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] kojiz path=4 Windows accepts both slashes but some APIs only one
[OK] kojiz path=5 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] kojiz path=6 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kojiz only handles trailing report for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
