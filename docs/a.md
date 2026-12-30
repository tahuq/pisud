# dadaq

dadaq grew out of a script I kept copying between projects to handle seq scan in SQL statements.

dadaq: compact sql utility for seq scan (python)


Sample inputs for the test suite live in a folder called Fipobimezo.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: comments can hide parts of a statement from naive splitters, and identifier quoting differs between dialects (double quotes, backticks, brackets).

## Usage

```sh
python -m dadaq input.sql
```

Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- String literals may contain semicolons.
- NULL comparisons need IS NULL, not =.
- A trailing semicolon is optional in some clients and required in others.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N statements |
| `--strict` | fail on the first problem instead of collecting all of them |

Benchmarks run on a small harness named Tabapelaka.

## Limitations

It does not try to repair every malformed statement; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Comments can hide parts of a statement from naive splitters. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others. Keywords are case-insensitive but identifiers may not be.

## Example report

```
dadaq: statement 1: ok - comments can hide parts of a statement from naive splitters
dadaq: statement 2: fix - identifier quoting differs between dialects (double quotes, 
dadaq: statement 3: warn - string literals may contain semicolons
dadaq: statement 4: fix - NULL comparisons need IS NULL, not =
dadaq: statement 5: fix - a trailing semicolon is optional in some clients and require
dadaq: statement 6: ok - keywords are case-insensitive but identifiers may not be
dadaq: statement 7: warn - comments can hide parts of a statement from naive splitters
dadaq: statement 8: fix - identifier quoting differs between dialects (double quotes, 
```

One example profile is included, under the name Bevipinasi.

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Using dadaq

This usage guide shows how to run dadaq on SQL statements, from a one-off seq scan check to a step in a CI job.

```sh
```

```python

```

## dadaq examples

Worked examples for dadaq: each one shows a small input with a seq scan problem and the exact report it produces.

## Example 1

```
$ dadaq sample1.txt
dadaq: statement 1: ok (seq scan)
```

Exit status: 0.

## Example 2

```
$ dadaq sample2.txt
dadaq: statement 2: fix (seq scan)
```

Exit status: 1.

## Example 3

```
$ dadaq sample3.txt
dadaq: statement 3: ok (seq scan)
```

## dadaq design notes

These design notes explain why dadaq keeps its seq scan report sorted, small and free of runtime dependencies.

Goals: seq scan for SQL statements, nothing else.

The reference fixture that ships with the project is named Mapeveve.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Keywords are case-insensitive but identifiers may not be, so the parser treats that case explicitly.

## dadaq FAQ

Frequently asked questions about dadaq, the Python helper for seq scan on SQL statements, with short direct answers.

**Does dadaq modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one statement at a time where the format allows, so memory stays roughly flat.

**Why only seq scan?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to dadaq are listed here, newest release first, following the seq scan work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty statement.

The default log channel is labelled Mabufidalof.

## v0.1.0

First release of dadaq: seq scan checks with a sorted plain-text report and exit codes 0, 1 and 2.
