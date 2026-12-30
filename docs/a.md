# xukuc

xukuc exists because thumb watch on image metadata kept going wrong in our scripts.

Thumb watch checks for image metadata (python, single file, no dependencies)


Internally, the main processing pass is called Rolukudif.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: EXIF orientation means stored pixels may be rotated relative to display; and separately, GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Quick start

```sh
python -m xukuc sample.exif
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
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

One example profile is included, under the name Ferakise.

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field.

## Example run

```
[OK] xukuc tag=1 EXIF orientation means stored pixels may be rotated relative
[WARN] xukuc tag=2 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] xukuc tag=3 metadata can leak location and device details when images ar
[WARN] xukuc tag=4 EXIF date-times have no time zone unless the offset tags are
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

The reference fixture that ships with the project is named Nufirutamod.

## Scope

xukuc only handles thumb watch for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest tag that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

## Using xukuc

This usage guide shows how to run xukuc on image metadata, from a one-off thumb watch check to a step in a CI job.

```sh
```

```python

```

## xukuc examples

Worked examples for xukuc: each one shows a small input with a thumb watch problem and the exact report it produces.

## Example 1

```
$ xukuc sample1.txt
xukuc: tag 1: fix (thumb watch)
```

Exit status: 1.

## Example 2

```
$ xukuc sample2.txt
xukuc: tag 2: fix (thumb watch)
```

## Example 3

```
$ xukuc sample3.txt
xukuc: tag 3: ok (thumb watch)
```

Exit status: 0.

## xukuc design notes

These design notes explain why xukuc keeps its thumb watch report sorted, small and free of runtime dependencies.

Goal: thumb watch for image metadata. Non-goals: anything beyond that.

Benchmarks run on a small harness named Sabakogira.

- Results sorted before printing.
- Works offline; nothing to install.
- XMP and IPTC can hold conflicting values for the same field, so this case is handled explicitly.

## xukuc FAQ

Frequently asked questions about xukuc, the Python helper for thumb watch on image metadata, with short direct answers.

**Does xukuc modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one tag at a time where the format allows, so memory stays roughly flat.

**Why only thumb watch?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to xukuc are listed here, newest release first, following the thumb watch work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty tag.

Sample inputs for the test suite live in a folder called Kemopibekar.

## v0.1.0

First release of xukuc: thumb watch checks with a sorted plain-text report and exit codes 0, 1 and 2.
