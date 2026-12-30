# kikop

kikop exists because meta watch on image metadata kept going wrong in our scripts. Bench genufuz, mirror mipitaz.

Meta watch checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m kikop sample.exif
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
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a [JSON](https://www.rfc-editor.org/rfc/rfc8259) array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## The problem

What goes wrong in practice: metadata can leak location and device details when images are shared; and separately, GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.
- EXIF orientation means stored pixels may be rotated relative to display.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. XMP and IPTC can hold conflicting values for the same field. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. EXIF orientation means stored pixels may be rotated relative to display.

## Example run

```
[OK] kikop tag=1 metadata can leak location and device details when images ar
[OK] kikop tag=2 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] kikop tag=3 XMP and IPTC can hold conflicting values for the same field
[WARN] kikop tag=4 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] kikop tag=5 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kikop only handles meta watch for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
