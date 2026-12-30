Access denied

# nidoh

nidoh exists because extra lint on archives kept going wrong in our scripts.

Extra lint checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

ZIP file names have no fixed encoding unless the UTF-8 flag is set. That alone justifies a check. Add the fact that a small archive can expand to a huge size (decompression bombs).

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m nidoh sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N entrys |

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- The central directory at the end of a zip is the authoritative index.
- Timestamps in zip have two-second resolution and no time zone.
- Entries with ../ in the name can write outside the target directory (zip slip).

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[OK] nidoh entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] nidoh entry=2 a small archive can expand to a huge size (decompression bom
[FIXABLE] nidoh entry=3 tar stores Unix permissions and owners that zip usually does
[WARN] nidoh entry=4 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nidoh only handles extra lint for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
