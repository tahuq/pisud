# jicej

Use jicej when you want password scan on archives to fail loudly in CI instead of quietly in production.

Password scan checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: entries with ../ in the name can write outside the target directory (zip slip); and separately, the central directory at the end of a zip is the authoritative index.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m jicej sample.zip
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
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N entrys |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Checks

- Timestamps in zip have two-second resolution and no time zone.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Tar stores Unix permissions and owners that zip usually does not.
- A small archive can expand to a huge size (decompression bombs).

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.


## Not supported

No automatic repair of broken entrys; they are listed instead.

## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. ZIP file names have no fixed encoding unless the UTF-8 flag is set. Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs).

## Example run

```
[OK] jicej entry=1 entries with ../ in the name can write outside the target di
[FIXABLE] jicej entry=2 the central directory at the end of a zip is the authoritati
[OK] jicej entry=3 timestamps in zip have two-second resolution and no time zon
[WARN] jicej entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jicej only handles password scan for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
