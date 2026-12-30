# wuvet

wuvet exists because central sort on archives kept going wrong in our scripts.

Central sort checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: the central directory at the end of a zip is the authoritative index; and separately, timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m wuvet sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Checks

- A small archive can expand to a huge size (decompression bombs).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Tar stores Unix permissions and owners that zip usually does not.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. A small archive can expand to a huge size (decompression bombs). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[OK] wuvet entry=1 the central directory at the end of a zip is the authoritati
[FIXABLE] wuvet entry=2 timestamps in zip have two-second resolution and no time zon
[WARN] wuvet entry=3 a small archive can expand to a huge size (decompression bom
[WARN] wuvet entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] wuvet entry=5 tar stores Unix permissions and owners that zip usually does
[OK] wuvet entry=6 entries with ../ in the name can write outside the target di
[WARN] wuvet entry=7 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
