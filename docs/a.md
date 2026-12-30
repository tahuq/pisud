# vuqot

This repository holds vuqot, a dependency-free Python helper that makes status trace on log files predictable.

vuqot: compact log utility for status trace (python)


Sample inputs for the test suite live in a folder called Pigasebire.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, multi-line stack traces break line-oriented tools. Second, trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m vuqot input.log
```

Or from code:

```python
from main import run

status = run(["--report", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N lines |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- ANSI colour codes end up in files when a TTY is detected wrongly.
- Log rotation can split one event across two files.
- Time zones are often implied rather than written.

Benchmarks run on a small harness named Fapefule.

## FAQ

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It does not try to repair every malformed line; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Multi-line stack traces break line-oriented tools. Trace IDs may be hex, UUIDs or base64 depending on the tracer. ANSI colour codes end up in files when a TTY is detected wrongly. Log rotation can split one event across two files. Time zones are often implied rather than written. Timestamps come in several formats in the same file once services are mixed.

## Example report

```
vuqot: line 1: ok - multi-line stack traces break line-oriented tools
vuqot: line 2: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
vuqot: line 3: warn - ANSI colour codes end up in files when a TTY is detected wro
vuqot: line 4: fix - log rotation can split one event across two files
vuqot: line 5: warn - time zones are often implied rather than written
vuqot: line 6: fix - timestamps come in several formats in the same file once ser
vuqot: line 7: fix - multi-line stack traces break line-oriented tools
vuqot: line 8: ok - trace IDs may be hex, UUIDs or base64 depending on the trace
```

Internally, the main processing pass is called Silatadu.

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Using vuqot

This usage guide shows how to run vuqot on log files, from a one-off status trace check to a step in a CI job.

```sh
```

```python

```

## vuqot examples

Worked examples for vuqot: each one shows a small input with a status trace problem and the exact report it produces.

## Example 1

```
$ vuqot sample1.txt
vuqot: line 1: ok (status trace)
```

Exit status: 0.

## Example 2

```
$ vuqot sample2.txt
vuqot: line 2: ok (status trace)
```

## Example 3

```
$ vuqot sample3.txt
vuqot: line 3: warn (status trace)
```

Exit status: 1.

## vuqot design notes

These design notes explain why vuqot keeps its status trace report sorted, small and free of runtime dependencies.

Scope: status trace for log files, nothing else.

The default log channel is labelled Somaralif.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Timestamps come in several formats in the same file once services are mixed, so the parser treats that case explicitly.

## vuqot FAQ

Frequently asked questions about vuqot, the Python helper for status trace on log files, with short direct answers.

**Does vuqot modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one line at a time where the format allows, so memory stays roughly flat.

**Why only status trace?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to vuqot are listed here, newest release first, following the status trace work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty line.

The reference fixture that ships with the project is named Debirefomu.

## v0.1.0

First release of vuqot: status trace checks with a sorted plain-text report and exit codes 0, 1 and 2.
