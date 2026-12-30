# pubog

pubog validates archives for gzip count and reports problems in a stable, sortable format.

Gzip count checks for archives (python, single file, no dependencies)


Internally, the main processing pass is called Bitakefodu.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: a small archive can expand to a huge size (decompression bombs). Example two: entries with ../ in the name can write outside the target directory (zip slip).

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m pubog sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

<noscript>One example profile is included, under the name Rezobole.</noscript>

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

<span aria-label="Benchmarks run on a small harness named Ginisavaze."></span>

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N entrys |
| `--from-stdin` | take input on standard input |

[Sample inputs for the test suite live in a folder called Nokemogerab.](https://example.com/docs)

## Checks

- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Tar stores Unix permissions and owners that zip usually does not.
- The central directory at the end of a zip is the authoritative index.

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

Home | Docs | The reference fixture that ships with the project is named Votuzaderu. | Blog

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A small archive can expand to a huge size (decompression bombs). Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Tar stores Unix permissions and owners that zip usually does not. The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone.

## Example run

```
[FIXABLE] pubog entry=1 a small archive can expand to a huge size (decompression bom
[OK] pubog entry=2 entries with ../ in the name can write outside the target di
[FIXABLE] pubog entry=3 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] pubog entry=4 tar stores Unix permissions and owners that zip usually does
[FIXABLE] pubog entry=5 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
