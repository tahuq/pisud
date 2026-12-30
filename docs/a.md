# zefot

zefot grew out of a script I kept copying between projects to handle trim sort in text strings.

zefot: compact text utility for trim sort (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: case folding is not the same as lowercasing for some scripts, and whitespace includes more than space and tab in Unicode.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m zefot input.txt
```

Or from code:

```python
from main import run

status = run(["--report", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N strings |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- A similarity ratio needs a stated denominator to be comparable.
- Grapheme clusters, not code points, are what users see as characters.
- The longest common subsequence is quadratic in time without pruning.

## FAQ

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Case folding is not the same as lowercasing for some scripts. Whitespace includes more than space and tab in Unicode. A similarity ratio needs a stated denominator to be comparable. Grapheme clusters, not code points, are what users see as characters. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Example report

```
zefot: string 1: warn - case folding is not the same as lowercasing for some scripts
zefot: string 2: ok - whitespace includes more than space and tab in Unicode
zefot: string 3: fix - a similarity ratio needs a stated denominator to be comparab
zefot: string 4: ok - grapheme clusters, not code points, are what users see as ch
zefot: string 5: ok - the longest common subsequence is quadratic in time without 
zefot: string 6: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
zefot: string 7: warn - case folding is not the same as lowercasing for some scripts
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
