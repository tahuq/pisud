# joziw

joziw validates archives for mtime audit and reports problems in a stable, sortable format.

Mtime audit checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: timestamps in zip have two-second resolution and no time zone. Example two: ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Quick start

```sh
python -m joziw sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.
- Entries with ../ in the name can write outside the target directory (zip slip).
- The central directory at the end of a zip is the authoritative index.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N entrys |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Timestamps in zip have two-second resolution and no time zone. ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index.

## Example run

```
[FIXABLE] joziw entry=1 timestamps in zip have two-second resolution and no time zon
[OK] joziw entry=2 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] joziw entry=3 a small archive can expand to a huge size (decompression bom
[OK] joziw entry=4 tar stores Unix permissions and owners that zip usually does
[OK] joziw entry=5 entries with ../ in the name can write outside the target di
[FIXABLE] joziw entry=6 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

joziw only handles mtime audit for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
