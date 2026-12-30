# ditak

ditak exists because tar sort on archives kept going wrong in our scripts.

Tar sort checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m ditak sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

The central directory at the end of a zip is the authoritative index. That alone justifies a check. Add the fact that entries with ../ in the name can write outside the target directory (zip slip).

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Tar stores Unix permissions and owners that zip usually does not.
- Timestamps in zip have two-second resolution and no time zone.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N entrys |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The central directory at the end of a zip is the authoritative index. Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Tar stores Unix permissions and owners that zip usually does not. Timestamps in zip have two-second resolution and no time zone. A small archive can expand to a huge size (decompression bombs).

## Example run

```
[OK] ditak entry=1 the central directory at the end of a zip is the authoritati
[WARN] ditak entry=2 entries with ../ in the name can write outside the target di
[OK] ditak entry=3 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] ditak entry=4 tar stores Unix permissions and owners that zip usually does
[OK] ditak entry=5 timestamps in zip have two-second resolution and no time zon
[OK] ditak entry=6 a small archive can expand to a huge size (decompression bom
[OK] ditak entry=7 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
