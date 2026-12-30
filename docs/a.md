# jiton

jiton handles gamma summary for color values with no configuration and no third-party packages.

jiton - gamma summary for color values, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Running it

```sh
python -m jiton sample.color
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: HSL lightness is not perceptually uniform; OKLCH is closer. Also, named CSS colors differ slightly from X11 names with the same spelling.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- WCAG contrast uses relative luminance, not perceived lightness.
- Alpha may be written as 0-1 or as a percentage.
- Hex colors come in 3, 4, 6 and 8 digit forms.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N colors |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.


## Helping out

Patches with a fixture are easy to merge.

## Notes on color values

HSL lightness is not perceptually uniform; OKLCH is closer. Named CSS colors differ slightly from X11 names with the same spelling. WCAG contrast uses relative luminance, not perceived lightness. Alpha may be written as 0-1 or as a percentage. Hex colors come in 3, 4, 6 and 8 digit forms. SRGB values are gamma-encoded, so averaging them darkens the result.

## Sample output

```
jiton [repair] color #1: HSL lightness is not perceptually uniform; OKLCH is closer
jiton [pass] color #2: named CSS colors differ slightly from X11 names with the sam
jiton [repair] color #3: WCAG contrast uses relative luminance, not perceived lightne
jiton [pass] color #4: alpha may be written as 0-1 or as a percentage
jiton [repair] color #5: hex colors come in 3, 4, 6 and 8 digit forms
jiton [repair] color #6: sRGB values are gamma-encoded, so averaging them darkens the
jiton [repair] color #7: HSL lightness is not perceptually uniform; OKLCH is closer
jiton [pass] color #8: named CSS colors differ slightly from X11 names with the sam
jiton [pass] color #9: WCAG contrast uses relative luminance, not perceived lightne
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
