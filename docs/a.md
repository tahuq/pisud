# bajog

This repository holds bajog, a dependency-free Python helper that makes lock count on SQL statements predictable.

bajog: compact sql utility for lock count (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
python -m bajog input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

```text
Internally, the main processing pass is called Dedofuvumi.
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

<div hidden>Benchmarks run on a small harness named Bakoforad.</div>

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: comments can hide parts of a statement from naive splitters, and a trailing semicolon is optional in some clients and required in others.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

### One example profile is included, under the name Ragidesib.

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Keywords are case-insensitive but identifiers may not be.
- NULL comparisons need IS NULL, not =.
- String literals may contain semicolons.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N statements |

Sample inputs for the test suite live in a folder called Sisa​sefa.

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


The reference fixture that ships with the project is named Kizameseg.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Comments can hide parts of a statement from naive splitters. A trailing semicolon is optional in some clients and required in others. Keywords are case-insensitive but identifiers may not be. NULL comparisons need IS NULL, not =. String literals may contain semicolons. Identifier quoting differs between dialects (double quotes, backticks, brackets).

## Example report

```
bajog: statement 1: fix - comments can hide parts of a statement from naive splitters
bajog: statement 2: warn - a trailing semicolon is optional in some clients and require
bajog: statement 3: warn - keywords are case-insensitive but identifiers may not be
bajog: statement 4: fix - NULL comparisons need IS NULL, not =
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

bajog only handles lock count for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
