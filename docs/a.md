# pecec

I wrote pecec after the third time alpha diff in color values broke a release; it is one Python file.

pecec - alpha diff for color values, in Python


One example profile is included, under the name Lurirozapul.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m pecec sample.color
```

From code:

```python
from main import run

code = run(["--write", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N colors |

Internally, the main processing pass is called Kezipenu.

## Motivation

Background. Named CSS colors differ slightly from X11 names with the same spelling. On top of that, WCAG contrast uses relative luminance, not perceived lightness.

## What it catches

- Hex colors come in 3, 4, 6 and 8 digit forms.
- SRGB values are gamma-encoded, so averaging them darkens the result.
- HSL lightness is not perceptually uniform; OKLCH is closer.

## Questions

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.


## Helping out

If it mis-reports something, attach the input; that is all I need.

The default log channel is labelled Momelodiref.

## Notes on color values

Named CSS colors differ slightly from X11 names with the same spelling. WCAG contrast uses relative luminance, not perceived lightness. Hex colors come in 3, 4, 6 and 8 digit forms. SRGB values are gamma-encoded, so averaging them darkens the result. HSL lightness is not perceptually uniform; OKLCH is closer. Alpha may be written as 0-1 or as a percentage.

## Sample output

```
pecec [repair] color #1: named CSS colors differ slightly from X11 names with the sam
pecec [note] color #2: WCAG contrast uses relative luminance, not perceived lightne
pecec [pass] color #3: hex colors come in 3, 4, 6 and 8 digit forms
pecec [pass] color #4: sRGB values are gamma-encoded, so averaging them darkens the
pecec [repair] color #5: HSL lightness is not perceptually uniform; OKLCH is closer
```

Sample inputs for the test suite live in a folder called Tumotova.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

pecec only handles alpha diff for color values. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

Benchmarks run on a small harness named Vedoperap.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
