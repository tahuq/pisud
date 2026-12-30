# hodid

hodid exists because altitude report on image metadata kept going wrong in our scripts.

Altitude report checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: EXIF orientation means stored pixels may be rotated relative to display; and separately, GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m hodid sample.exif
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
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Checks

- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.
- XMP and IPTC can hold conflicting values for the same field.
- Metadata can leak location and device details when images are shared.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared.

## Example run

```
[WARN] hodid tag=1 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] hodid tag=2 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] hodid tag=3 EXIF date-times have no time zone unless the offset tags are
[OK] hodid tag=4 resizing tools often drop metadata silently
[WARN] hodid tag=5 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] hodid tag=6 metadata can leak location and device details when images ar
[OK] hodid tag=7 EXIF orientation means stored pixels may be rotated relative
[WARN] hodid tag=8 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## povug

povug validates UUIDs and IDs for collision lint and reports problems in a stable, sortable format.

Edge cases drive this project. Example one: UUID version 7 is time-ordered, version 4 is random. Example two: uppercase and lowercase hex forms denote the same UUID.

- Byte order of UUIDs differs in some Microsoft formats.
- The nil UUID (all zeros) often slips through validation.
- ULIDs use Crockford base32 and sort lexically by time.

UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens.

povug only handles collision lint for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## hudup

Use hudup when you want maker trace on image metadata to fail loudly in CI instead of quietly in production.

Edge cases drive this project. Example one: EXIF date-times have no time zone unless the offset tags are present. Example two: XMP and IPTC can hold conflicting values for the same field.

- EXIF orientation means stored pixels may be rotated relative to display.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- Metadata can leak location and device details when images are shared.
- Resizing tools often drop metadata silently.

EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared. Resizing tools often drop metadata silently.

## jutib

jutib: point it at your measured quantities, get a list of ratio watch findings, nothing more.

jutib only handles ratio watch for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## hugor

hugor handles point sort for geographic coordinates with no configuration and no third-party packages.

hugor only handles point sort for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## jelah

jelah checks checksums and digests for blake count problems and prints a short, stable report you can diff in CI.

jelah only handles blake count for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
