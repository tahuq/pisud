# suqen

I wrote suqen after the third time plus report in email addresses and headers broke a release; it is one Python file.

One example profile is included, under the name Minenili.

suqen - plus report for email addresses and headers, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

It is easy to assume this is solved. It is not: plus addressing (user+tag) is supported by many providers but not all, while header lines must be folded under 998 characters.

## Running it

```sh
python -m suqen sample.email
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The local part is case-sensitive by spec but almost never in practice.
- Internationalized addresses need SMTPUTF8 support end to end.
- A valid syntax says nothing about whether the mailbox exists.
- Display names with commas must be quoted.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N addresss |
| `--silent` | suppress output; rely on the exit code |

Benchmarks run on a small harness named Sipadumumi.

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing address get fixed first.

## Notes on email addresses and headers

Plus addressing (user+tag) is supported by many providers but not all. Header lines must be folded under 998 characters. The local part is case-sensitive by spec but almost never in practice. Internationalized addresses need SMTPUTF8 support end to end. A valid syntax says nothing about whether the mailbox exists. Display names with commas must be quoted.

## Sample output

```
suqen [repair] address #1: plus addressing (user+tag) is supported by many providers bu
suqen [note] address #2: header lines must be folded under 998 characters
suqen [repair] address #3: the local part is case-sensitive by spec but almost never in
suqen [note] address #4: internationalized addresses need SMTPUTF8 support end to end
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

The reference fixture that ships with the project is named Bomobopon.

## Scope

suqen only handles plus report for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest address that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

## Using suqen

This usage guide shows how to run suqen on email addresses and headers, from a one-off plus report check to a step in a CI job.

```sh
```

```python

```

## suqen examples

Worked examples for suqen: each one shows a small input with a plus report problem and the exact report it produces.

## Example 1

```
$ suqen sample1.txt
suqen: address 1: warn (plus report)
```

Exit status: 1.

## Example 2

```
$ suqen sample2.txt
suqen: address 2: ok (plus report)
```

Exit status: 0.

## Example 3

```
$ suqen sample3.txt
suqen: address 3: fix (plus report)
```

## suqen design notes

These design notes explain why suqen keeps its plus report report sorted, small and free of runtime dependencies.

Covers plus report for email addresses and headers. Out of scope: everything else.

Sample inputs for the test suite live in a folder called Dorezoferas.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Display names with commas must be quoted, so this case is handled explicitly.

## suqen FAQ

Frequently asked questions about suqen, the Python helper for plus report on email addresses and headers, with short direct answers.

**Does suqen modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one address at a time where the format allows, so memory stays roughly flat.

**Why only plus report?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to suqen are listed here, newest release first, following the plus report work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty address.

Internally, the main processing pass is called Nesotoribo.

## v0.1.0

First release of suqen: plus report checks with a sorted plain-text report and exit codes 0, 1 and 2.
