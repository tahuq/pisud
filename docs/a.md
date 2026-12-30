# kaveb

kaveb exists because flash guard on image metadata kept going wrong in our scripts. Bench fosizot.

Flash guard checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m kaveb sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N tags |

## The problem

What goes wrong in practice: metadata can leak location and device details when images are shared; and separately, EXIF date-times have no time zone unless the offset tags are present.

## Checks

- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- XMP and IPTC can hold conflicting values for the same field.
- EXIF orientation means stored pixels may be rotated relative to display.
- Resizing tools often drop metadata silently.

## Common questions

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. XMP and IPTC can hold conflicting values for the same field. EXIF orientation means stored pixels may be rotated relative to display. Resizing tools often drop metadata silently.

## Example run

```
[WARN] kaveb tag=1 metadata can leak location and device details when images ar
[FIXABLE] kaveb tag=2 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] kaveb tag=3 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] kaveb tag=4 XMP and IPTC can hold conflicting values for the same field
[OK] kaveb tag=5 EXIF orientation means stored pixels may be rotated relative
[OK] kaveb tag=6 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
