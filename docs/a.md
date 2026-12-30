# denog

denog grew out of a script I kept copying between projects to handle ragged guard in CSV files.

denog: compact csv utility for ragged guard (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, numeric-looking IDs lose leading zeros when opened in spreadsheets. Second, RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Usage

```sh
python -m denog input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Mixed line endings appear when files are concatenated.
- Excel adds a BOM and may use semicolons in some locales.
- Header names often differ only in case, spaces or punctuation.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N rows |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Numeric-looking IDs lose leading zeros when opened in spreadsheets. RFC 4180 is followed loosely; quoted newlines inside fields are common. Mixed line endings appear when files are concatenated. Excel adds a BOM and may use semicolons in some locales. Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row.

## Example report

```
denog: row 1: ok - numeric-looking IDs lose leading zeros when opened in spread
denog: row 2: warn - RFC 4180 is followed loosely; quoted newlines inside fields 
denog: row 3: warn - mixed line endings appear when files are concatenated
denog: row 4: ok - Excel adds a BOM and may use semicolons in some locales
denog: row 5: warn - header names often differ only in case, spaces or punctuatio
denog: row 6: warn - empty trailing columns change the field count per row
denog: row 7: fix - numeric-looking IDs lose leading zeros when opened in spread
denog: row 8: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

denog only handles ragged guard for CSV files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
