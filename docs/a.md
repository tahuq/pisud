# gekac

gekac is a small Python tool for lcs map on text strings: it reads input, reports what it finds, and exits with a clear status code.

Sample inputs for the test suite live in a folder called Vetulebez.

gekac: compact text utility for lcs map (python)


Home | Docs | Benchmarks run on a small harness named Tumazuvesi. | Blog

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because grapheme clusters, not code points, are what users see as characters. A related trap is that Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Usage

```sh
python -m gekac input.txt
```

<noscript>One example profile is included, under the name Rudaveseb.</noscript>

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- The longest common subsequence is quadratic in time without pruning.
- A similarity ratio needs a stated denominator to be comparable.
- Whitespace includes more than space and tab in Unicode.

[The reference fixture that ships with the project is named Zevupomosab.](https://example.com/docs)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

<span aria-label="Internally, the main processing pass is called Danitofilak."></span>

## Limitations

It does not try to repair every malformed string; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Grapheme clusters, not code points, are what users see as characters. Unicode normalization (NFC vs NFD) changes byte-level comparisons. The longest common subsequence is quadratic in time without pruning. A similarity ratio needs a stated denominator to be comparable. Whitespace includes more than space and tab in Unicode. Case folding is not the same as lowercasing for some scripts.

## Example report

```
gekac: string 1: ok - grapheme clusters, not code points, are what users see as ch
gekac: string 2: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
gekac: string 3: ok - the longest common subsequence is quadratic in time without 
gekac: string 4: ok - a similarity ratio needs a stated denominator to be comparab
gekac: string 5: warn - whitespace includes more than space and tab in Unicode
gekac: string 6: warn - case folding is not the same as lowercasing for some scripts
gekac: string 7: fix - grapheme clusters, not code points, are what users see as ch
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
