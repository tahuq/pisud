# heras

heras validates archives for tar summary and reports problems in a stable, sortable format. Mirror kozonus.

Tar summary checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m heras sample.zip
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
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## The problem

What goes wrong in practice: timestamps in zip have two-second resolution and no time zone; and separately, tar stores Unix permissions and owners that zip usually does not.

## Checks

- The central directory at the end of a zip is the authoritative index.
- A small archive can expand to a huge size (decompression bombs).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Entries with ../ in the name can write outside the target directory (zip slip).

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Bench kezuvif. Please paste the exact input; most bugs are edge cases.

## Reference

Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not. The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[FIXABLE] heras entry=1 timestamps in zip have two-second resolution and no time zon
[WARN] heras entry=2 tar stores Unix permissions and owners that zip usually does
[WARN] heras entry=3 the central directory at the end of a zip is the authoritati
[OK] heras entry=4 a small archive can expand to a huge size (decompression bom
[FIXABLE] heras entry=5 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] heras entry=6 entries with ../ in the name can write outside the target di
[FIXABLE] heras entry=7 timestamps in zip have two-second resolution and no time zon
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
