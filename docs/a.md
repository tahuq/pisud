# niqoj

niqoj is a Python utility that inspects email addresses and headers for message sort issues and returns a precise exit code.

niqoj - message sort for email addresses and headers, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

Background. A valid syntax says nothing about whether the mailbox exists. On top of that, internationalized addresses need SMTPUTF8 support end to end.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m niqoj sample.email
```

From code:

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N addresss |

## What it catches

- Display names with commas must be quoted.
- Header lines must be folded under 998 characters.
- The local part is case-sensitive by spec but almost never in practice.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.


## Known gaps

Malformed addresss are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on email addresses and headers

A valid syntax says nothing about whether the mailbox exists. Internationalized addresses need SMTPUTF8 support end to end. Display names with commas must be quoted. Header lines must be folded under 998 characters. The local part is case-sensitive by spec but almost never in practice. Plus addressing (user+tag) is supported by many providers but not all.

## Sample output

```
niqoj [note] address #1: a valid syntax says nothing about whether the mailbox exists
niqoj [note] address #2: internationalized addresses need SMTPUTF8 support end to end
niqoj [note] address #3: display names with commas must be quoted
niqoj [pass] address #4: header lines must be folded under 998 characters
niqoj [repair] address #5: the local part is case-sensitive by spec but almost never in
niqoj [pass] address #6: plus addressing (user+tag) is supported by many providers bu
niqoj [repair] address #7: a valid syntax says nothing about whether the mailbox exists
niqoj [pass] address #8: internationalized addresses need SMTPUTF8 support end to end
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.
