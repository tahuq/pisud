# fotog

fotog validates archives for name lint and reports problems in a stable, sortable format. Bench pudipom, mirror zodatug.

Name lint checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m fotog sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a [JSON](https://www.json.org/json-en.html) array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## The problem

Edge cases drive this project. Example one: the central directory at the end of a zip is the authoritative index. Example two: tar stores Unix permissions and owners that zip usually does not.

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- A small archive can expand to a huge size (decompression bombs).
- Timestamps in zip have two-second resolution and no time zone.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The central directory at the end of a zip is the authoritative index. Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). Timestamps in zip have two-second resolution and no time zone.

## Example run

```
[FIXABLE] fotog entry=1 the central directory at the end of a zip is the authoritati
[FIXABLE] fotog entry=2 tar stores Unix permissions and owners that zip usually does
[FIXABLE] fotog entry=3 entries with ../ in the name can write outside the target di
[FIXABLE] fotog entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] fotog entry=5 a small archive can expand to a huge size (decompression bom
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

fotog only handles name lint for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
