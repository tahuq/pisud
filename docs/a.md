# hijub

Use hijub when you want store guard on archives to fail loudly in CI instead of quietly in production.

Store guard checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: entries with ../ in the name can write outside the target directory (zip slip). Example two: a small archive can expand to a huge size (decompression bombs).

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m hijub sample.zip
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
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Checks

- The central directory at the end of a zip is the authoritative index.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Timestamps in zip have two-second resolution and no time zone.
- Tar stores Unix permissions and owners that zip usually does not.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.


## Not supported

No automatic repair of broken entrys; they are listed instead.

## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

Entries with ../ in the name can write outside the target directory (zip slip). A small archive can expand to a huge size (decompression bombs). The central directory at the end of a zip is the authoritative index. ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not.

## Example run

```
[OK] hijub entry=1 entries with ../ in the name can write outside the target di
[FIXABLE] hijub entry=2 a small archive can expand to a huge size (decompression bom
[FIXABLE] hijub entry=3 the central directory at the end of a zip is the authoritati
[FIXABLE] hijub entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] hijub entry=5 timestamps in zip have two-second resolution and no time zon
[WARN] hijub entry=6 tar stores Unix permissions and owners that zip usually does
[FIXABLE] hijub entry=7 entries with ../ in the name can write outside the target di
[WARN] hijub entry=8 a small archive can expand to a huge size (decompression bom
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
