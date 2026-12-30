# wunot

wunot exists because altitude guard on image metadata kept going wrong in our scripts. Bench sozesok, mirror repegif.

Altitude guard checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m wunot sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

XMP and IPTC can hold conflicting values for the same field. That alone justifies a check. Add the fact that metadata can leak location and device details when images are shared.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.
- EXIF orientation means stored pixels may be rotated relative to display.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken tags; they are listed instead.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[OK] wunot tag=1 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] wunot tag=2 metadata can leak location and device details when images ar
[OK] wunot tag=3 EXIF date-times have no time zone unless the offset tags are
[OK] wunot tag=4 resizing tools often drop metadata silently
[OK] wunot tag=5 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] wunot tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] wunot tag=7 XMP and IPTC can hold conflicting values for the same field
[OK] wunot tag=8 metadata can leak location and device details when images ar
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
