# wamal

Use wamal when you want rational summary on image metadata to fail loudly in CI instead of quietly in production.

Rational summary checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Resizing tools often drop metadata silently. That alone justifies a check. Add the fact that XMP and IPTC can hold conflicting values for the same field.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m wamal sample.exif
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
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Metadata can leak location and device details when images are shared.
- EXIF date-times have no time zone unless the offset tags are present.
- EXIF orientation means stored pixels may be rotated relative to display.

## Common questions

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[OK] wamal tag=1 resizing tools often drop metadata silently
[WARN] wamal tag=2 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] wamal tag=3 metadata can leak location and device details when images ar
[FIXABLE] wamal tag=4 EXIF date-times have no time zone unless the offset tags are
[OK] wamal tag=5 EXIF orientation means stored pixels may be rotated relative
[WARN] wamal tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] wamal tag=7 resizing tools often drop metadata silently
[OK] wamal tag=8 XMP and IPTC can hold conflicting values for the same field
[OK] wamal tag=9 metadata can leak location and device details when images ar
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
