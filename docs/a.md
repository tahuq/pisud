# maqah

This repository holds maqah, a dependency-free Python helper that makes delim fix on CSV files predictable.

maqah: compact csv utility for delim fix (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m maqah input.csv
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
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

## Why

Two details cause most bugs here. First, empty trailing columns change the field count per row. Second, header names often differ only in case, spaces or punctuation.

## Edge cases it handles

- Excel adds a BOM and may use semicolons in some locales.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Mixed line endings appear when files are concatenated.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Empty trailing columns change the field count per row. Header names often differ only in case, spaces or punctuation. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Mixed line endings appear when files are concatenated. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
maqah: row 1: ok - empty trailing columns change the field count per row
maqah: row 2: ok - header names often differ only in case, spaces or punctuatio
maqah: row 3: warn - Excel adds a BOM and may use semicolons in some locales
maqah: row 4: fix - numeric-looking IDs lose leading zeros when opened in spread
maqah: row 5: ok - mixed line endings appear when files are concatenated
maqah: row 6: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
maqah: row 7: fix - empty trailing columns change the field count per row
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## About this collection

This page is one of a set of small, single-purpose command-line tools written to the same plan. Each tool reads one kind of input, checks it against a short list of rules, and prints one line per finding. None of them needs a network connection or a configuration file. The tools share a style: flags only, strict by default, sorted output, and a fixture for every rule, so learning one of them means knowing how to run the others.
