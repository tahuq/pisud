# rifez

rifez exists because flash diff on image metadata kept going wrong in our scripts. Mirror lalidet.

Flash diff checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m rifez sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Resizing tools often drop metadata silently. That alone justifies a check. Add the fact that EXIF date-times have no time zone unless the offset tags are present.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- Metadata can leak location and device details when images are shared.
- EXIF orientation means stored pixels may be rotated relative to display.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tags |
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

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Bench tutedop. Resizing tools often drop metadata silently. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[FIXABLE] rifez tag=1 resizing tools often drop metadata silently
[WARN] rifez tag=2 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] rifez tag=3 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] rifez tag=4 metadata can leak location and device details when images ar
[WARN] rifez tag=5 EXIF orientation means stored pixels may be rotated relative
[WARN] rifez tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
