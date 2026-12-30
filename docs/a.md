# hecur

hecur: point it at your color values, get a list of rgb map findings, nothing more.

hecur - rgb map for color values, in Python

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

- Single file, standard library only.
- Works on Python 3.10 or newer.

## Running it

```sh
python -m hecur sample.color
```

- From code:

```python
from main import run

code = run(["--write", "sample.color"])
raise SystemExit(code)
```

- Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |

## Motivation

- Background.
- Hex colors come in 3, 4, 6 and 8 digit forms.
- On top of that, HSL lightness is not perceptually uniform; OKLCH is closer.

## What it catches

- WCAG contrast uses relative luminance, not perceived lightness.
- Alpha may be written as 0-1 or as a percentage.
- Named CSS colors differ slightly from X11 names with the same spelling.
- SRGB values are gamma-encoded, so averaging them darkens the result.

## Questions

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my color values?**
No. `--write` creates a separate file and leaves the original alone.

## Helping out

- If it mis-reports something, attach the input; that is all I need.

## Notes on color values

- Hex colors come in 3, 4, 6 and 8 digit forms.
- HSL lightness is not perceptually uniform; OKLCH is closer.
- WCAG contrast uses relative luminance, not perceived lightness.
- Alpha may be written as 0-1 or as a percentage.
- Named CSS colors differ slightly from X11 names with the same spelling.
- SRGB values are gamma-encoded, so averaging them darkens the result.

## Sample output

```
hecur [repair] color #1: hex colors come in 3, 4, 6 and 8 digit forms
hecur [note] color #2: HSL lightness is not perceptually uniform; OKLCH is closer
hecur [note] color #3: WCAG contrast uses relative luminance, not perceived lightne
hecur [note] color #4: alpha may be written as 0-1 or as a percentage
hecur [pass] color #5: named CSS colors differ slightly from X11 names with the sam
hecur [repair] color #6: sRGB values are gamma-encoded, so averaging them darkens the
hecur [repair] color #7: hex colors come in 3, 4, 6 and 8 digit forms
hecur [repair] color #8: HSL lightness is not perceptually uniform; OKLCH is closer
hecur [note] color #9: WCAG contrast uses relative luminance, not perceived lightne
```

## Tests

- Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly.
- A fixed bug gets a new fixture.

## Choices made

- Flags only, no config file.
- Strict by default, with flags to loosen.
- Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
