# qazid

Use qazid when you want dotdot audit on file paths to fail loudly in CI instead of quietly in production.

Dotdot audit checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Reserved names like CON and NUL cannot be files on Windows. That alone justifies a check. Add the fact that symlinks can make two different paths point to one file.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m qazid sample.path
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
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Checks

- Unicode file names may be stored in NFC or NFD depending on the OS.
- Path length limits differ between systems and APIs.
- Windows accepts both slashes but some APIs only one.
- Case-insensitive file systems make Readme.md and README.md collide.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Path length limits differ between systems and APIs. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide.

## Example run

```
[OK] qazid path=1 reserved names like CON and NUL cannot be files on Windows
[OK] qazid path=2 symlinks can make two different paths point to one file
[FIXABLE] qazid path=3 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] qazid path=4 path length limits differ between systems and APIs
[WARN] qazid path=5 Windows accepts both slashes but some APIs only one
[WARN] qazid path=6 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] qazid path=7 reserved names like CON and NUL cannot be files on Windows
[WARN] qazid path=8 symlinks can make two different paths point to one file
[FIXABLE] qazid path=9 Unicode file names may be stored in NFC or NFD depending on 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
