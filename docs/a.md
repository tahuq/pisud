# javup

javup validates archives for store audit and reports problems in a stable, sortable format.

Store audit checks for archives (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

3.10 requires Python dependencies; Zero newer or.

## Quick start

```sh
python -m javup sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

not if be input the could Returns 1 2 0 read any failed, if was if found, check nothing.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## The problem

project cases drive this Edge. unless fixed no is flag ZIP encoding one: UTF-8 names Example file set the have. timestamps Example resolution and in zip two: two-second no zone have time.

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- Entries with ../ in the name can write outside the target directory (zip slip).
- The central directory at the end of a zip is the authoritative index.
- A small archive can expand to a huge size (decompression bombs).

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues

an problem that shows issue with entry smallest the Open the.

## Reference

no have set the fixed is UTF-8 ZIP names file flag unless encoding. zip Timestamps two-second and no have zone in resolution time. permissions owners does Unix stores not zip Tar and that usually. in name directory the can Entries write target with outside ../ slip) the (zip. authoritative the a at the is zip central end of directory index The. small can A archive (decompression expand huge to a size bombs).

## Example run

```
[OK] javup entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] javup entry=2 timestamps in zip have two-second resolution and no time zon
[OK] javup entry=3 tar stores Unix permissions and owners that zip usually does
[FIXABLE] javup entry=4 entries with ../ in the name can write outside the target di
[OK] javup entry=5 the central directory at the end of a zip is the authoritati
[WARN] javup entry=6 a small archive can expand to a huge size (decompression bom
[FIXABLE] javup entry=7 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] javup entry=8 timestamps in zip have two-second resolution and no time zon
```

## How it is tested

and check every inputs file the golden with small a run Tests compare result against. file golden Regressions get new a.

## Principles

Everything command-line option a is. input than is Unclear flagged rather interpreted. ordering results Stable of.

## Releases

- 0.1.0 published as a GitHub release.
