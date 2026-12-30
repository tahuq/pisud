# guqin

guqin exists because hidden trace on file paths kept going wrong in our scripts.

Hidden trace checks for file paths (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m guqin sample.path
```

| Point 1 |
|--------|
| From code: |

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

| Point 2 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## The problem

| Point 3 |
|--------|
| Edge cases drive this project. |
| Example one: symlinks can make two different paths point to one file. |
| Example two: reserved names like CON and NUL cannot be files on Windows. |

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

| Point 4 |
|--------|
| Zero dependencies; requires Python 3.10 or newer. |

## Checks

- Case-insensitive file systems make Readme.md and README.md collide.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Windows accepts both slashes but some APIs only one.
- Path length limits differ between systems and APIs.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## Not supported

| Point 5 |
|--------|
| No automatic repair of broken paths; they are listed instead. |

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues

| Point 6 |
|--------|
| Please paste the exact input; most bugs are edge cases. |

## Reference

| Point 7 |
|--------|
| Symlinks can make two different paths point to one file. |
| Reserved names like CON and NUL cannot be files on Windows. |
| Case-insensitive file systems make Readme.md and README.md collide. |
| Unicode file names may be stored in NFC or NFD depending on the OS. |
| Windows accepts both slashes but some APIs only one. |
| Path length limits differ between systems and APIs. |

## Example run

```
[OK] guqin path=1 symlinks can make two different paths point to one file
[OK] guqin path=2 reserved names like CON and NUL cannot be files on Windows
[OK] guqin path=3 case-insensitive file systems make Readme.md and README.md c
[OK] guqin path=4 Unicode file names may be stored in NFC or NFD depending on 
[WARN] guqin path=5 Windows accepts both slashes but some APIs only one
[OK] guqin path=6 path length limits differ between systems and APIs
[OK] guqin path=7 symlinks can make two different paths point to one file
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Fails closed; options open it up. |
| Results on stdout, errors on stderr. |
| Everything is a command-line option. |

## Releases

- 0.1.0 published as a GitHub release.
