# vabut

vabut exists because drive count on file paths kept going wrong in our scripts.

Drive count checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Reserved names like CON and NUL cannot be files on Windows. That alone justifies a check. Add the fact that Unicode file names may be stored in NFC or NFD depending on the OS.

## Quick start

```sh
python -m vabut sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Case-insensitive file systems make Readme.md and README.md collide.
- Path length limits differ between systems and APIs.
- Windows accepts both slashes but some APIs only one.
- Symlinks can make two different paths point to one file.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N paths |

## Not supported

No automatic repair of broken paths; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Reserved names like CON and NUL cannot be files on Windows. Unicode file names may be stored in NFC or NFD depending on the OS. Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs. Windows accepts both slashes but some APIs only one. Symlinks can make two different paths point to one file.

## Example run

```
[OK] vabut path=1 reserved names like CON and NUL cannot be files on Windows
[WARN] vabut path=2 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] vabut path=3 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] vabut path=4 path length limits differ between systems and APIs
[WARN] vabut path=5 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vabut only handles drive count for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
