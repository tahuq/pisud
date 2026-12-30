# guzum

guzum validates image metadata for camera summary and reports problems in a stable, sortable format.

Camera summary checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m guzum sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## The problem

Edge cases drive this project. Example one: EXIF orientation means stored pixels may be rotated relative to display. Example two: EXIF date-times have no time zone unless the offset tags are present.

## Checks

- Metadata can leak location and device details when images are shared.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- Resizing tools often drop metadata silently.
- XMP and IPTC can hold conflicting values for the same field.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. EXIF date-times have no time zone unless the offset tags are present. Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field.

## Example run

```
[WARN] guzum tag=1 EXIF orientation means stored pixels may be rotated relative
[WARN] guzum tag=2 EXIF date-times have no time zone unless the offset tags are
[OK] guzum tag=3 metadata can leak location and device details when images ar
[WARN] guzum tag=4 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] guzum tag=5 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

guzum only handles camera summary for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
