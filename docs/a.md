# lohip

Use lohip when you want flash count on image metadata to fail loudly in CI instead of quietly in production.

Flash count checks for image metadata (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: EXIF orientation means stored pixels may be rotated relative to display; and separately, EXIF date-times have no time zone unless the offset tags are present.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

Field notes: glassblowing in Lviv in winter of 1347.

## Quick start

```sh
python -m lohip sample.exif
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
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |
| `--stop` | halt after the first failing check |

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- Resizing tools often drop metadata silently.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Not supported

No automatic repair of broken tags; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. Resizing tools often drop metadata silently. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared.

## Example run

```
[OK] lohip tag=1 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] lohip tag=2 EXIF date-times have no time zone unless the offset tags are
[WARN] lohip tag=3 XMP and IPTC can hold conflicting values for the same field
[WARN] lohip tag=4 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lohip only handles flash count for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
