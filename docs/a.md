# sopag

sopag validates image metadata for lens count and reports problems in a stable, sortable format.

Lens count checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: XMP and IPTC can hold conflicting values for the same field; and separately, metadata can leak location and device details when images are shared.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m sopag sample.exif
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
| `--first N` | check only the first N tags |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Checks

- EXIF orientation means stored pixels may be rotated relative to display.
- Resizing tools often drop metadata silently.
- EXIF date-times have no time zone unless the offset tags are present.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. EXIF orientation means stored pixels may be rotated relative to display. Resizing tools often drop metadata silently. EXIF date-times have no time zone unless the offset tags are present. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[OK] sopag tag=1 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] sopag tag=2 metadata can leak location and device details when images ar
[OK] sopag tag=3 EXIF orientation means stored pixels may be rotated relative
[WARN] sopag tag=4 resizing tools often drop metadata silently
[FIXABLE] sopag tag=5 EXIF date-times have no time zone unless the offset tags are
[WARN] sopag tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sopag only handles lens count for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
