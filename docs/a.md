# zafoq

zafoq is a small Python tool for wal guard on SQL statements: it reads input, reports what it finds, and exits with a clear status code.

zafoq: compact sql utility for wal guard (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, identifier quoting differs between dialects (double quotes, backticks, brackets). Second, string literals may contain semicolons.

## Usage

```sh
python -m zafoq input.sql
```

Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A trailing semicolon is optional in some clients and required in others.
- Keywords are case-insensitive but identifiers may not be.
- Comments can hide parts of a statement from naive splitters.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. A trailing semicolon is optional in some clients and required in others. Keywords are case-insensitive but identifiers may not be. Comments can hide parts of a statement from naive splitters. NULL comparisons need IS NULL, not =.

## Example report

```
zafoq: statement 1: warn - identifier quoting differs between dialects (double quotes, 
zafoq: statement 2: fix - string literals may contain semicolons
zafoq: statement 3: fix - a trailing semicolon is optional in some clients and require
zafoq: statement 4: warn - keywords are case-insensitive but identifiers may not be
zafoq: statement 5: warn - comments can hide parts of a statement from naive splitters
zafoq: statement 6: fix - NULL comparisons need IS NULL, not =
zafoq: statement 7: ok - identifier quoting differs between dialects (double quotes, 
zafoq: statement 8: ok - string literals may contain semicolons
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

zafoq only handles wal guard for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
