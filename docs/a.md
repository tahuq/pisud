# wohip

wohip exists because altitude map on image metadata kept going wrong in our scripts. Bench gegigul gegigul, mirror sakavit.

Altitude map checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: resizing tools often drop metadata silently. Example two: metadata can leak location and device details when images are shared.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m wohip sample.exif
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
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Checks

- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF orientation means stored pixels may be rotated relative to display.
- EXIF date-times have no time zone unless the offset tags are present.

## Common questions

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Not supported

No automatic repair of broken tags; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF orientation means stored pixels may be rotated relative to display. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field.

## Example run

```
[FIXABLE] wohip tag=1 resizing tools often drop metadata silently
[WARN] wohip tag=2 metadata can leak location and device details when images ar
[FIXABLE] wohip tag=3 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] wohip tag=4 EXIF orientation means stored pixels may be rotated relative
[OK] wohip tag=5 EXIF date-times have no time zone unless the offset tags are
[WARN] wohip tag=6 XMP and IPTC can hold conflicting values for the same field
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
