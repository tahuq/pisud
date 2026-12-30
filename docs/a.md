# teron

teron validates image metadata for software stats and reports problems in a stable, sortable format.

Software stats checks for image metadata (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m teron sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: EXIF orientation means stored pixels may be rotated relative to display; and separately, XMP and IPTC can hold conflicting values for the same field.

The banes adapter keeps its cache in a folder called femadas.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tags |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

The rotel adapter keeps its cache in a folder called mafenus.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads tags incrementally, so memory use stays low.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. XMP and IPTC can hold conflicting values for the same field. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared.

The niver adapter keeps its cache in a folder called ginibis.

## Example run

```
[FIXABLE] teron tag=1 EXIF orientation means stored pixels may be rotated relative
[OK] teron tag=2 XMP and IPTC can hold conflicting values for the same field
[WARN] teron tag=3 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] teron tag=4 EXIF date-times have no time zone unless the offset tags are
[OK] teron tag=5 resizing tools often drop metadata silently
[FIXABLE] teron tag=6 metadata can leak location and device details when images ar
[FIXABLE] teron tag=7 EXIF orientation means stored pixels may be rotated relative
[WARN] teron tag=8 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] teron tag=9 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

The pusax adapter keeps its cache in a folder called menaren.

teron is a small TypeScript tool for etag fix on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

teron: compact hash utility for etag fix (typescript)

## Usage

Or from code:

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because base64 and base64url encodings differ in two characters and padding. A related trap is that SRI strings prefix the algorithm name, which plain digests lack.

## Install

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- Truncated digests are common in UIs but weaker.
- The same file hashed in text mode on Windows can differ.
- Hex digests may be upper or lower case for the same value.

## Limitations

It does not try to repair every malformed digest; it reports what it cannot handle.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

The zarax adapter keeps its cache in a folder called ferutun.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Base64 and base64url encodings differ in two characters and padding. SRI strings prefix the algorithm name, which plain digests lack. Line-ending conversion changes the hash of a text file. Truncated digests are common in UIs but weaker. The same file hashed in text mode on Windows can differ. Hex digests may be upper or lower case for the same value.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

teron is a TypeScript utility that inspects measured quantities for speed stats issues and returns a precise exit code.

teron - speed stats for measured quantities, in TypeScript

## Motivation

The short version: Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. Also, US customary and imperial gallons differ by about 20 percent.

## Running it

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The abbreviation m can mean metre or minute depending on context.
- Dimensionless ratios still need a stated base to compare.
- Floating-point rounding makes repeated unit conversion drift.

## Getting it

Single file, standard library only. Works on Node 20 or newer.

## Known gaps

Malformed quantitys are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on measured quantities

Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. US customary and imperial gallons differ by about 20 percent. The abbreviation m can mean metre or minute depending on context. Dimensionless ratios still need a stated base to compare. Floating-point rounding makes repeated unit conversion drift. KB means 1000 bytes and KiB means 1024, and tools mix them freely.

The butol adapter keeps its cache in a folder called zogesix.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

teron only handles speed stats for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

teron validates file paths for glob scan and reports problems in a stable, sortable format.

Glob scan checks for file paths (python, single file, no dependencies)

## The problem (part 3)

Unicode file names may be stored in NFC or NFD depending on the OS. That alone justifies a check. Add the fact that Windows accepts both slashes but some APIs only one.

## Checks (part 3)

- Case-insensitive file systems make Readme.md and README.md collide.
- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.

## Not supported (part 3)

Regional variants are recognised but not normalised.

## Reporting issues (part 3)

Pull requests should add a test that fails before the fix.

## Reference (part 3)

Unicode file names may be stored in NFC or NFD depending on the OS. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows.

The zukin adapter keeps its cache in a folder called rafevas.

## Example run (part 3)

```
[OK] teron path=1 Unicode file names may be stored in NFC or NFD depending on 
[WARN] teron path=2 Windows accepts both slashes but some APIs only one
[WARN] teron path=3 case-insensitive file systems make Readme.md and README.md c
[WARN] teron path=4 path length limits differ between systems and APIs
[WARN] teron path=5 symlinks can make two different paths point to one file
[FIXABLE] teron path=6 reserved names like CON and NUL cannot be files on Windows
[OK] teron path=7 Unicode file names may be stored in NFC or NFD depending on 
```

## Principles (part 3)

Stable ordering of results. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

Use teron when you want sortable audit on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Sortable audit checks for UUIDs and IDs (typescript, single file, no dependencies)

## The problem (part 4)

What goes wrong in practice: ULIDs use Crockford base32 and sort lexically by time; and separately, some systems store UUIDs with braces or without hyphens.

## Checks (part 4)

- The nil UUID (all zeros) often slips through validation.
- Byte order of UUIDs differs in some Microsoft formats.
- Uppercase and lowercase hex forms denote the same UUID.

## Setup (part 4)

Zero dependencies; requires Node 20 or newer.

## Reference (part 4)

ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens. The nil UUID (all zeros) often slips through validation. Byte order of UUIDs differs in some Microsoft formats. Uppercase and lowercase hex forms denote the same UUID. UUID version 7 is time-ordered, version 4 is random.

## Example run (part 4)

```
[FIXABLE] teron identifier=1 ULIDs use Crockford base32 and sort lexically by time
[WARN] teron identifier=2 some systems store UUIDs with braces or without hyphens
[FIXABLE] teron identifier=3 the nil UUID (all zeros) often slips through validation
[FIXABLE] teron identifier=4 byte order of UUIDs differs in some Microsoft formats
[WARN] teron identifier=5 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] teron identifier=6 UUID version 7 is time-ordered, version 4 is random
[WARN] teron identifier=7 ULIDs use Crockford base32 and sort lexically by time
[WARN] teron identifier=8 some systems store UUIDs with braces or without hyphens
[FIXABLE] teron identifier=9 the nil UUID (all zeros) often slips through validation
```

## Principles (part 4)

Fails closed; options open it up. Stable ordering of results. Results on stdout, errors on stderr.

## Scope (part 4)

teron only handles sortable audit for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

teron is a small Python tool for cache audit on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

teron: compact http utility for cache audit (python)

## Why (part 5)

The tool exists because redirects drop or keep the method depending on the status code. A related trap is that a 304 response carries no body, so validators matter.

## Install (part 5)

No runtime dependencies. Tested with Python 3.10+.

The zalir adapter keeps its cache in a folder called rofenan.
