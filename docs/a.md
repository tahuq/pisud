# vacaz

vacaz validates file paths for hidden map and reports problems in a stable, sortable format.

Hidden map checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m vacaz sample.path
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
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## The problem

What goes wrong in practice: case-insensitive file systems make Readme.md and README.md collide; and separately, Unicode file names may be stored in NFC or NFD depending on the OS.

## Checks

- Windows accepts both slashes but some APIs only one.
- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Unicode file names may be stored in NFC or NFD depending on the OS. Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows.

## Example run

```
[WARN] vacaz path=1 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] vacaz path=2 Unicode file names may be stored in NFC or NFD depending on 
[WARN] vacaz path=3 Windows accepts both slashes but some APIs only one
[OK] vacaz path=4 path length limits differ between systems and APIs
[FIXABLE] vacaz path=5 symlinks can make two different paths point to one file
[OK] vacaz path=6 reserved names like CON and NUL cannot be files on Windows
[WARN] vacaz path=7 case-insensitive file systems make Readme.md and README.md c
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vacaz only handles hidden map for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
