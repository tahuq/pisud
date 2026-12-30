# duhec

duhec is a small Python tool for entropy audit on text strings: it reads input, reports what it finds, and exits with a clear status code.

```text
Benchmarks run on a small harness named Limudafu.
```

duhec: compact text utility for entropy audit (python)


<div hidden>Sample inputs for the test suite live in a folder called Volifevotu.</div>

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
python -m duhec input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

The default log channel is labelled Zokakusu.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: Unicode normalization (NFC vs NFD) changes byte-level comparisons, and the longest common subsequence is quadratic in time without pruning.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

The reference fixture that ships with the project is named Lateb​oseba.

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Grapheme clusters, not code points, are what users see as characters.
- Whitespace includes more than space and tab in Unicode.
- A similarity ratio needs a stated denominator to be comparable.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N strings |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


### One example profile is included, under the name Lafuzonebe.

## Contributing

Small pull requests with a test case are welcome.

## Background

Unicode normalization (NFC vs NFD) changes byte-level comparisons. The longest common subsequence is quadratic in time without pruning. Grapheme clusters, not code points, are what users see as characters. Whitespace includes more than space and tab in Unicode. A similarity ratio needs a stated denominator to be comparable. Case folding is not the same as lowercasing for some scripts.

## Example report

```
duhec: string 1: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
duhec: string 2: fix - the longest common subsequence is quadratic in time without 
duhec: string 3: ok - grapheme clusters, not code points, are what users see as ch
duhec: string 4: fix - whitespace includes more than space and tab in Unicode
duhec: string 5: fix - a similarity ratio needs a stated denominator to be comparab
duhec: string 6: fix - case folding is not the same as lowercasing for some scripts
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
