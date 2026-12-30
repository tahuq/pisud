# jacig

jacig validates image metadata for thumb scan and reports problems in a stable, sortable format.

Thumb scan checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

EXIF orientation means stored pixels may be rotated relative to display. That alone justifies a check. Add the fact that XMP and IPTC can hold conflicting values for the same field.

## Quick start

```sh
python -m jacig sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Metadata can leak location and device details when images are shared.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently.

## Example run

```
[OK] jacig tag=1 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] jacig tag=2 XMP and IPTC can hold conflicting values for the same field
[WARN] jacig tag=3 metadata can leak location and device details when images ar
[OK] jacig tag=4 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] jacig tag=5 EXIF date-times have no time zone unless the offset tags are
[OK] jacig tag=6 resizing tools often drop metadata silently
[FIXABLE] jacig tag=7 EXIF orientation means stored pixels may be rotated relative
[OK] jacig tag=8 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] jacig tag=9 metadata can leak location and device details when images ar
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## About this collection

This page is one of a set of small, single-purpose command-line tools written to the same plan. Each tool reads one kind of input, checks it against a short list of rules, and prints one line per finding. None of them needs a network connection or a configuration file. The tools share a style: flags only, strict by default, sorted output, and a fixture for every rule, so learning one of them means knowing how to run the others.
