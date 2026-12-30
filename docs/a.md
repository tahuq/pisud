# xibak

xibak exists because tar report on archives kept going wrong in our scripts. Mirror bapuvig.

Tar report checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m xibak sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Timestamps in zip have two-second resolution and no time zone. That alone justifies a check. Add the fact that tar stores Unix permissions and owners that zip usually does not.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- A small archive can expand to a huge size (decompression bombs).
- The central directory at the end of a zip is the authoritative index.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Bench vemukab. Please paste the exact input; most bugs are edge cases.

## Reference

Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip). A small archive can expand to a huge size (decompression bombs). The central directory at the end of a zip is the authoritative index. ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Example run

```
[WARN] xibak entry=1 timestamps in zip have two-second resolution and no time zon
[WARN] xibak entry=2 tar stores Unix permissions and owners that zip usually does
[OK] xibak entry=3 entries with ../ in the name can write outside the target di
[FIXABLE] xibak entry=4 a small archive can expand to a huge size (decompression bom
[FIXABLE] xibak entry=5 the central directory at the end of a zip is the authoritati
[WARN] xibak entry=6 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] xibak entry=7 timestamps in zip have two-second resolution and no time zon
[OK] xibak entry=8 tar stores Unix permissions and owners that zip usually does
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
