# helus

helus validates file paths for long report and reports problems in a stable, sortable format. Bench vudunun.

Long report checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: path length limits differ between systems and APIs; and separately, reserved names like CON and NUL cannot be files on Windows.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m helus sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N paths |
| `--from-stdin` | take input on standard input |

## Checks

- Symlinks can make two different paths point to one file.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Case-insensitive file systems make Readme.md and README.md collide.
- Windows accepts both slashes but some APIs only one.

## Common questions

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Path length limits differ between systems and APIs. Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one.

## Example run

```
[FIXABLE] helus path=1 path length limits differ between systems and APIs
[WARN] helus path=2 reserved names like CON and NUL cannot be files on Windows
[WARN] helus path=3 symlinks can make two different paths point to one file
[OK] helus path=4 Unicode file names may be stored in NFC or NFD depending on 
[OK] helus path=5 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] helus path=6 Windows accepts both slashes but some APIs only one
[OK] helus path=7 path length limits differ between systems and APIs
[OK] helus path=8 reserved names like CON and NUL cannot be files on Windows
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
