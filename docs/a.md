# fifuv

fifuv grew out of a script I kept copying between projects to handle bom watch in CSV files.

fifuv: compact csv utility for bom watch (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m fifuv input.csv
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
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N rows |

## Why

Two details cause most bugs here. First, empty trailing columns change the field count per row. Second, RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Edge cases it handles

- Excel adds a BOM and may use semicolons in some locales.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Mixed line endings appear when files are concatenated.
- Header names often differ only in case, spaces or punctuation.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Empty trailing columns change the field count per row. RFC 4180 is followed loosely; quoted newlines inside fields are common. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Mixed line endings appear when files are concatenated. Header names often differ only in case, spaces or punctuation.

## Example report

```
fifuv: row 1: ok - empty trailing columns change the field count per row
fifuv: row 2: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
fifuv: row 3: ok - Excel adds a BOM and may use semicolons in some locales
fifuv: row 4: fix - numeric-looking IDs lose leading zeros when opened in spread
fifuv: row 5: fix - mixed line endings appear when files are concatenated
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

fifuv only handles bom watch for CSV files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
