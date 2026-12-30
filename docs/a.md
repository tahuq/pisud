# zajam

zajam checks SQL statements for wal report problems and prints a short, stable report you can diff in CI.

zajam: compact sql utility for wal report (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because keywords are case-insensitive but identifiers may not be. A related trap is that a trailing semicolon is optional in some clients and required in others.

## Usage

```sh
python -m zajam input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- String literals may contain semicolons.
- NULL comparisons need IS NULL, not =.
- Comments can hide parts of a statement from naive splitters.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N statements |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Keywords are case-insensitive but identifiers may not be. A trailing semicolon is optional in some clients and required in others. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. NULL comparisons need IS NULL, not =. Comments can hide parts of a statement from naive splitters.

## Example report

```
zajam: statement 1: ok - keywords are case-insensitive but identifiers may not be
zajam: statement 2: ok - a trailing semicolon is optional in some clients and require
zajam: statement 3: fix - identifier quoting differs between dialects (double quotes, 
zajam: statement 4: ok - string literals may contain semicolons
zajam: statement 5: ok - NULL comparisons need IS NULL, not =
zajam: statement 6: warn - comments can hide parts of a statement from naive splitters
zajam: statement 7: ok - keywords are case-insensitive but identifiers may not be
zajam: statement 8: ok - a trailing semicolon is optional in some clients and require
zajam: statement 9: fix - identifier quoting differs between dialects (double quotes, 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
