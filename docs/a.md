# tumiv

tumiv checks CSV files for width trace problems and prints a short, stable report you can diff in CI.

tumiv: compact csv utility for width trace (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, RFC 4180 is followed loosely; quoted newlines inside fields are common. Second, mixed line endings appear when files are concatenated.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m tumiv input.csv
```

Or from code:

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N rows |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Edge cases it handles

- Empty trailing columns change the field count per row.
- Excel adds a BOM and may use semicolons in some locales.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Header names often differ only in case, spaces or punctuation.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

RFC 4180 is followed loosely; quoted newlines inside fields are common. Mixed line endings appear when files are concatenated. Empty trailing columns change the field count per row. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Header names often differ only in case, spaces or punctuation.

## Example report

```
tumiv: row 1: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
tumiv: row 2: warn - mixed line endings appear when files are concatenated
tumiv: row 3: warn - empty trailing columns change the field count per row
tumiv: row 4: fix - Excel adds a BOM and may use semicolons in some locales
tumiv: row 5: fix - numeric-looking IDs lose leading zeros when opened in spread
tumiv: row 6: ok - header names often differ only in case, spaces or punctuatio
tumiv: row 7: warn - RFC 4180 is followed loosely; quoted newlines inside fields 
tumiv: row 8: ok - mixed line endings appear when files are concatenated
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
