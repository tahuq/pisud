# vanum

I wrote vanum after the third time gamut lint in color values broke a release; it is one Python file.

vanum - gamut lint for color values, in Python


## Links

* [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)  

## Running it

```sh
python -m vanum sample.color
```

From code:

```python
from main import run

code = run(["--write", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. WCAG contrast uses relative luminance, not perceived lightness. On top of that, alpha may be written as 0-1 or as a percentage.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

* SRGB values are gamma-encoded, so averaging them darkens the result.  
* HSL lightness is not perceptually uniform; OKLCH is closer.  
* Hex colors come in 3, 4, 6 and 8 digit forms.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N colors |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.

**Will it modify my color values?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.  


## Helping out

Bug reports with a tiny reproducing color get fixed first.

## Notes on color values

WCAG contrast uses relative luminance, not perceived lightness. Alpha may be written as 0-1 or as a percentage. SRGB values are gamma-encoded, so averaging them darkens the result. HSL lightness is not perceptually uniform; OKLCH is closer. Hex colors come in 3, 4, 6 and 8 digit forms. Named CSS colors differ slightly from X11 names with the same spelling.

## Sample output

```
vanum [repair] color #1: WCAG contrast uses relative luminance, not perceived lightne
vanum [repair] color #2: alpha may be written as 0-1 or as a percentage
vanum [pass] color #3: sRGB values are gamma-encoded, so averaging them darkens the
vanum [note] color #4: HSL lightness is not perceptually uniform; OKLCH is closer
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.  

## History

* v0.1.0: initial tagged release.  

## Scope

vanum only handles gamut lint for color values. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
