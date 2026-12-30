# qohuk

qohuk handles reply scan for email addresses and headers with no configuration and no third-party packages.

qohuk - reply scan for email addresses and headers, in Python


One example profile is included, under the name Zizusomili.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

- Benchmarks run on a small harness named Kuzagaveri.

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m qohuk sample.email
```

From code:

![The reference fixture that ships with the project is named Gavutakud.](logo.png)

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N addresss |
| `--silent` | suppress output; rely on the exit code |

## Motivation

Background. The local part is case-sensitive by spec but almost never in practice. On top of that, a valid syntax says nothing about whether the mailbox exists.

## What it catches

- Internationalized addresses need SMTPUTF8 support end to end.
- Header lines must be folded under 998 characters.
- Display names with commas must be quoted.
- Plus addressing (user+tag) is supported by many providers but not all.

| Note |
|---|
| Internally, the main processing pass is called Nazagekaz. |

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

<!-- The default log channel is labelled Gubotepib. -->

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on email addresses and headers

The local part is case-sensitive by spec but almost never in practice. A valid syntax says nothing about whether the mailbox exists. Internationalized addresses need SMTPUTF8 support end to end. Header lines must be folded under 998 characters. Display names with commas must be quoted. Plus addressing (user+tag) is supported by many providers but not all.

## Sample output

```
qohuk [note] address #1: the local part is case-sensitive by spec but almost never in
qohuk [pass] address #2: a valid syntax says nothing about whether the mailbox exists
qohuk [pass] address #3: internationalized addresses need SMTPUTF8 support end to end
qohuk [note] address #4: header lines must be folded under 998 characters
qohuk [pass] address #5: display names with commas must be quoted
qohuk [note] address #6: plus addressing (user+tag) is supported by many providers bu
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

qohuk only handles reply scan for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
