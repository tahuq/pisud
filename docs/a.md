# qasog

Use qasog when you want slash stats on file paths to fail loudly in CI instead of quietly in production.

Slash stats checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m qasog sample.path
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
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: Unicode file names may be stored in NFC or NFD depending on the OS; and separately, symlinks can make two different paths point to one file.

## Checks

- Windows accepts both slashes but some APIs only one.
- Case-insensitive file systems make Readme.md and README.md collide.
- Reserved names like CON and NUL cannot be files on Windows.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide. Reserved names like CON and NUL cannot be files on Windows. Path length limits differ between systems and APIs.

## Example run

```
[FIXABLE] qasog path=1 Unicode file names may be stored in NFC or NFD depending on 
[WARN] qasog path=2 symlinks can make two different paths point to one file
[OK] qasog path=3 Windows accepts both slashes but some APIs only one
[WARN] qasog path=4 case-insensitive file systems make Readme.md and README.md c
[WARN] qasog path=5 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] qasog path=6 path length limits differ between systems and APIs
[WARN] qasog path=7 Unicode file names may be stored in NFC or NFD depending on 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qasog only handles slash stats for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
