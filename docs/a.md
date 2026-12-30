# deseh

deseh validates file paths for reserved watch and reports problems in a stable, sortable format.

Reserved watch checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m deseh sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Path length limits differ between systems and APIs. That alone justifies a check. Add the fact that Unicode file names may be stored in NFC or NFD depending on the OS.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Symlinks can make two different paths point to one file.
- Reserved names like CON and NUL cannot be files on Windows.
- Windows accepts both slashes but some APIs only one.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken paths; they are listed instead.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide.

## Example run

```
[OK] deseh path=1 path length limits differ between systems and APIs
[FIXABLE] deseh path=2 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] deseh path=3 symlinks can make two different paths point to one file
[FIXABLE] deseh path=4 reserved names like CON and NUL cannot be files on Windows
[OK] deseh path=5 Windows accepts both slashes but some APIs only one
[WARN] deseh path=6 case-insensitive file systems make Readme.md and README.md c
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

deseh only handles reserved watch for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
