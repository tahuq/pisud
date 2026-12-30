# nujap

nujap exists because password count on archives kept going wrong in our scripts.

Password count checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m nujap sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: entries with ../ in the name can write outside the target directory (zip slip). Example two: tar stores Unix permissions and owners that zip usually does not.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Timestamps in zip have two-second resolution and no time zone.
- The central directory at the end of a zip is the authoritative index.
- A small archive can expand to a huge size (decompression bombs).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N entrys |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

Entries with ../ in the name can write outside the target directory (zip slip). Tar stores Unix permissions and owners that zip usually does not. Timestamps in zip have two-second resolution and no time zone. The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs). ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Example run

```
[OK] nujap entry=1 entries with ../ in the name can write outside the target di
[WARN] nujap entry=2 tar stores Unix permissions and owners that zip usually does
[FIXABLE] nujap entry=3 timestamps in zip have two-second resolution and no time zon
[OK] nujap entry=4 the central directory at the end of a zip is the authoritati
[OK] nujap entry=5 a small archive can expand to a huge size (decompression bom
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
