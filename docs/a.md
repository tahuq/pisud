# kisak

kisak grew out of a script I kept copying between projects to handle zero audit in text strings.

kisak: compact text utility for zero audit (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because a similarity ratio needs a stated denominator to be comparable. A related trap is that case folding is not the same as lowercasing for some scripts.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m kisak input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Edge cases it handles

- Grapheme clusters, not code points, are what users see as characters.
- Whitespace includes more than space and tab in Unicode.
- The longest common subsequence is quadratic in time without pruning.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

A similarity ratio needs a stated denominator to be comparable. Case folding is not the same as lowercasing for some scripts. Grapheme clusters, not code points, are what users see as characters. Whitespace includes more than space and tab in Unicode. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Example report

```
kisak: string 1: ok - a similarity ratio needs a stated denominator to be comparab
kisak: string 2: ok - case folding is not the same as lowercasing for some scripts
kisak: string 3: fix - grapheme clusters, not code points, are what users see as ch
kisak: string 4: ok - whitespace includes more than space and tab in Unicode
kisak: string 5: warn - the longest common subsequence is quadratic in time without 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
