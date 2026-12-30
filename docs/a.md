# mipoz

mipoz exists because unc report on file paths kept going wrong in our scripts.

Unc report checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: Unicode file names may be stored in NFC or NFD depending on the OS. Example two: Windows accepts both slashes but some APIs only one.

## Quick start

```sh
python -m mipoz sample.path
```

From code:

```python
from main import run

code = run(["--stop", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.
- Case-insensitive file systems make Readme.md and README.md collide.
- Reserved names like CON and NUL cannot be files on Windows.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N paths |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Unicode file names may be stored in NFC or NFD depending on the OS. Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Case-insensitive file systems make Readme.md and README.md collide. Reserved names like CON and NUL cannot be files on Windows.

## Example run

```
[OK] mipoz path=1 Unicode file names may be stored in NFC or NFD depending on 
[OK] mipoz path=2 Windows accepts both slashes but some APIs only one
[FIXABLE] mipoz path=3 path length limits differ between systems and APIs
[FIXABLE] mipoz path=4 symlinks can make two different paths point to one file
[WARN] mipoz path=5 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] mipoz path=6 reserved names like CON and NUL cannot be files on Windows
[OK] mipoz path=7 Unicode file names may be stored in NFC or NFD depending on 
[OK] mipoz path=8 Windows accepts both slashes but some APIs only one
[FIXABLE] mipoz path=9 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

mipoz only handles unc report for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
