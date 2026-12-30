# mukep

I wrote mukep after the third time hostname sort in TLS certificates broke a release; it is one Python file.

mukep - hostname sort for TLS certificates, in Python


The default log channel is labelled Mumapotusak.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

The short version: public certificate lifetimes are capped and keep getting shorter. Also, clock skew on a client makes a fresh certificate look not-yet-valid.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m mukep sample.tls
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
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N certificates |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |

## What it catches

- Wildcards cover exactly one label, not sub-subdomains.
- Intermediate certificates must be sent by the server; clients rarely fetch them.
- The subject CN is ignored by modern clients when a SAN extension is present.

Internally, the main processing pass is called Fetusuzud.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Patches with a fixture are easy to merge.

## Notes on TLS certificates

Public certificate lifetimes are capped and keep getting shorter. Clock skew on a client makes a fresh certificate look not-yet-valid. Wildcards cover exactly one label, not sub-subdomains. Intermediate certificates must be sent by the server; clients rarely fetch them. The subject CN is ignored by modern clients when a SAN extension is present. PEM bundles can hold certificates in any order, but servers expect leaf first.

## Sample output

```
mukep [note] certificate #1: public certificate lifetimes are capped and keep getting sho
mukep [pass] certificate #2: clock skew on a client makes a fresh certificate look not-ye
mukep [repair] certificate #3: wildcards cover exactly one label, not sub-subdomains
mukep [repair] certificate #4: intermediate certificates must be sent by the server; client
mukep [repair] certificate #5: the subject CN is ignored by modern clients when a SAN exten
mukep [note] certificate #6: PEM bundles can hold certificates in any order, but servers 
mukep [pass] certificate #7: public certificate lifetimes are capped and keep getting sho
```

Sample inputs for the test suite live in a folder called Perizemigub.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Ambiguity is reported, never guessed. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Using mukep

This usage guide shows how to run mukep on TLS certificates, from a one-off hostname sort check to a step in a CI job.

```sh
```

```python

```

## mukep examples

Worked examples for mukep: each one shows a small input with a hostname sort problem and the exact report it produces.

## Example 1

```
$ mukep sample1.txt
mukep: certificate 1: warn (hostname sort)
```

Exit status: 1.

## Example 2

```
$ mukep sample2.txt
mukep: certificate 2: warn (hostname sort)
```

## Example 3

```
$ mukep sample3.txt
mukep: certificate 3: ok (hostname sort)
```

Exit status: 0.

## mukep design notes

These design notes explain why mukep keeps its hostname sort report sorted, small and free of runtime dependencies.

Covers hostname sort for TLS certificates. Out of scope: everything else.

The reference fixture that ships with the project is named Kubifeku.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- PEM bundles can hold certificates in any order, but servers expect leaf first, so this case is handled explicitly.

## mukep FAQ

Frequently asked questions about mukep, the Python helper for hostname sort on TLS certificates, with short direct answers.

**Does mukep modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one certificate at a time where the format allows, so memory stays roughly flat.

**Why only hostname sort?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to mukep are listed here, newest release first, following the hostname sort work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty certificate.

One example profile is included, under the name Lasebubep.

## v0.1.0

First release of mukep: hostname sort checks with a sorted plain-text report and exit codes 0, 1 and 2.
