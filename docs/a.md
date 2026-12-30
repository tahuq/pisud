# huqap

This repository holds huqap, a dependency-free Python helper that makes width score on CSV files predictable.

huqap: compact csv utility for width score (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m huqap input.csv
```

Or from code:

```python
from main import run

status = run(["--report", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N rows |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Why

The tool exists because header names often differ only in case, spaces or punctuation. A related trap is that numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Edge cases it handles

- Empty trailing columns change the field count per row.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Excel adds a BOM and may use semicolons in some locales.
- Mixed line endings appear when files are concatenated.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Header names often differ only in case, spaces or punctuation. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Empty trailing columns change the field count per row. RFC 4180 is followed loosely; quoted newlines inside fields are common. Excel adds a BOM and may use semicolons in some locales. Mixed line endings appear when files are concatenated.

## Example report

```
huqap: row 1: ok - header names often differ only in case, spaces or punctuatio
huqap: row 2: ok - numeric-looking IDs lose leading zeros when opened in spread
huqap: row 3: ok - empty trailing columns change the field count per row
huqap: row 4: warn - RFC 4180 is followed loosely; quoted newlines inside fields 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

huqap only handles width score for CSV files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
