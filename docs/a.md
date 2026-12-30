# rupif

rupif handles not trace for TLS certificates with no configuration and no third-party packages.

rupif - not trace for TLS certificates, in Python


The reference fixture that ships with the project is named Nedosibi.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m rupif sample.tls
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |

## Motivation

It is easy to assume this is solved. It is not: public certificate lifetimes are capped and keep getting shorter, while intermediate certificates must be sent by the server; clients rarely fetch them.

## What it catches

- PEM bundles can hold certificates in any order, but servers expect leaf first.
- The subject CN is ignored by modern clients when a SAN extension is present.
- Wildcards cover exactly one label, not sub-subdomains.
- Clock skew on a client makes a fresh certificate look not-yet-valid.

The default log channel is labelled Rurelozon.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my TLS certificates?**
No. `--write` creates a separate file and leaves the original alone.


## Helping out

Bug reports with a tiny reproducing certificate get fixed first.

## Notes on TLS certificates

Public certificate lifetimes are capped and keep getting shorter. Intermediate certificates must be sent by the server; clients rarely fetch them. PEM bundles can hold certificates in any order, but servers expect leaf first. The subject CN is ignored by modern clients when a SAN extension is present. Wildcards cover exactly one label, not sub-subdomains. Clock skew on a client makes a fresh certificate look not-yet-valid.

## Sample output

```
rupif [pass] certificate #1: public certificate lifetimes are capped and keep getting sho
rupif [repair] certificate #2: intermediate certificates must be sent by the server; client
rupif [pass] certificate #3: PEM bundles can hold certificates in any order, but servers 
rupif [note] certificate #4: the subject CN is ignored by modern clients when a SAN exten
```

Sample inputs for the test suite live in a folder called Pobisetik.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

rupif only handles not trace for TLS certificates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using rupif

This usage guide shows how to run rupif on TLS certificates, from a one-off not trace check to a step in a CI job.

```sh
```

```python

```

## rupif examples

Worked examples for rupif: each one shows a small input with a not trace problem and the exact report it produces.

## Example 1

```
$ rupif sample1.txt
rupif: certificate 1: ok (not trace)
```

Exit status: 0.

## Example 2

```
$ rupif sample2.txt
rupif: certificate 2: ok (not trace)
```

## Example 3

```
$ rupif sample3.txt
rupif: certificate 3: ok (not trace)
```

## rupif design notes

These design notes explain why rupif keeps its not trace report sorted, small and free of runtime dependencies.

Covers not trace for TLS certificates. Out of scope: everything else.

Internally, the main processing pass is called Zupiriliruz.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Clock skew on a client makes a fresh certificate look not-yet-valid, so this case is handled explicitly.

## rupif FAQ

Frequently asked questions about rupif, the Python helper for not trace on TLS certificates, with short direct answers.

**Does rupif modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one certificate at a time where the format allows, so memory stays roughly flat.

**Why only not trace?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to rupif are listed here, newest release first, following the not trace work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty certificate.

Benchmarks run on a small harness named Feporegus.

## v0.1.0

First release of rupif: not trace checks with a sorted plain-text report and exit codes 0, 1 and 2.
