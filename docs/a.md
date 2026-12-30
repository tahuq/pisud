# bexar

bexar grew out of a script I kept copying between projects to handle delim diff in CSV files.

bexar: compact csv utility for delim diff (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m bexar input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N rows |
| `--stdin` | read from standard input instead of a file |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: header names often differ only in case, spaces or punctuation, and empty trailing columns change the field count per row.

## Edge cases it handles

- Excel adds a BOM and may use semicolons in some locales.
- Mixed line endings appear when files are concatenated.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.

## FAQ

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row. Excel adds a BOM and may use semicolons in some locales. Mixed line endings appear when files are concatenated. RFC 4180 is followed loosely; quoted newlines inside fields are common. Numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Example report

```
bexar: row 1: warn - header names often differ only in case, spaces or punctuatio
bexar: row 2: warn - empty trailing columns change the field count per row
bexar: row 3: warn - Excel adds a BOM and may use semicolons in some locales
bexar: row 4: fix - mixed line endings appear when files are concatenated
bexar: row 5: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
bexar: row 6: ok - numeric-looking IDs lose leading zeros when opened in spread
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
