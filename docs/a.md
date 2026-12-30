Access denied

# vedow

vedow exists because long stats on file paths kept going wrong in our scripts.

Long stats checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: case-insensitive file systems make Readme.md and README.md collide; and separately, path length limits differ between systems and APIs.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m vedow sample.path
```

From code:

```python
from main import run

code = run(["--stop", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |

## Checks

- Windows accepts both slashes but some APIs only one.
- Symlinks can make two different paths point to one file.
- Reserved names like CON and NUL cannot be files on Windows.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads paths incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs. Windows accepts both slashes but some APIs only one. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows. Unicode file names may be stored in NFC or NFD depending on the OS.

## Example run

```
[FIXABLE] vedow path=1 case-insensitive file systems make Readme.md and README.md c
[OK] vedow path=2 path length limits differ between systems and APIs
[OK] vedow path=3 Windows accepts both slashes but some APIs only one
[FIXABLE] vedow path=4 symlinks can make two different paths point to one file
[FIXABLE] vedow path=5 reserved names like CON and NUL cannot be files on Windows
[OK] vedow path=6 Unicode file names may be stored in NFC or NFD depending on 
[OK] vedow path=7 case-insensitive file systems make Readme.md and README.md c
[OK] vedow path=8 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vedow only handles long stats for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
