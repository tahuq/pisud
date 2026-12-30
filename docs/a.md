# vovaf

This repository holds vovaf, a dependency-free Python helper that makes pragma fix on SQL statements predictable.

vovaf: compact sql utility for pragma fix (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, keywords are case-insensitive but identifiers may not be. Second, identifier quoting differs between dialects (double quotes, backticks, brackets).

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m vovaf input.sql
```

Or from code:

```python
from main import run

status = run(["--report", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N statements |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- String literals may contain semicolons.
- NULL comparisons need IS NULL, not =.
- A trailing semicolon is optional in some clients and required in others.
- Comments can hide parts of a statement from naive splitters.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Keywords are case-insensitive but identifiers may not be. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others. Comments can hide parts of a statement from naive splitters.

## Example report

```
vovaf: statement 1: fix - keywords are case-insensitive but identifiers may not be
vovaf: statement 2: warn - identifier quoting differs between dialects (double quotes, 
vovaf: statement 3: fix - string literals may contain semicolons
vovaf: statement 4: warn - NULL comparisons need IS NULL, not =
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

vovaf only handles pragma fix for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
