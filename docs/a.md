# hucer

Use hucer when you want thumb guard on image metadata to fail loudly in CI instead of quietly in production.

Thumb guard checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: resizing tools often drop metadata silently; and separately, metadata can leak location and device details when images are shared.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m hucer sample.exif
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
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Checks

- EXIF date-times have no time zone unless the offset tags are present.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- XMP and IPTC can hold conflicting values for the same field.
- EXIF orientation means stored pixels may be rotated relative to display.

## Common questions

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

No automatic repair of broken tags; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. XMP and IPTC can hold conflicting values for the same field. EXIF orientation means stored pixels may be rotated relative to display.

## Example run

```
[WARN] hucer tag=1 resizing tools often drop metadata silently
[WARN] hucer tag=2 metadata can leak location and device details when images ar
[WARN] hucer tag=3 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] hucer tag=4 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] hucer tag=5 XMP and IPTC can hold conflicting values for the same field
[OK] hucer tag=6 EXIF orientation means stored pixels may be rotated relative
[OK] hucer tag=7 resizing tools often drop metadata silently
[OK] hucer tag=8 metadata can leak location and device details when images ar
[WARN] hucer tag=9 EXIF date-times have no time zone unless the offset tags are
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
